/**
 * API client utility for attaching JWT tokens to requests
 * Automatically includes Bearer token from localStorage
 */

export async function apiCall(
  url: string,
  options: RequestInit & { skipAuth?: boolean } = {}
): Promise<Response> {
  const { skipAuth = false, ...fetchOptions } = options;
  
  const headers = new Headers(fetchOptions.headers || {});
  
  // Attach JWT token if not explicitly skipped
  if (!skipAuth) {
    const token = typeof window !== 'undefined' ? localStorage.getItem('auth-access-token') : null;
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
  }
  
  const response = await fetch(url, {
    ...fetchOptions,
    headers,
  });
  
  // If 401, try to refresh token and retry
  if (response.status === 401 && !skipAuth) {
    const refreshToken = typeof window !== 'undefined' ? localStorage.getItem('auth-refresh-token') : null;
    if (refreshToken) {
      try {
        const refreshResp = await fetch('/api/auth/refresh', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refreshToken }),
        });
        if (refreshResp.ok) {
          const data = await refreshResp.json();
          localStorage.setItem('auth-access-token', data.accessToken);
          // Retry original request with new token
          headers.set('Authorization', `Bearer ${data.accessToken}`);
          return fetch(url, {
            ...fetchOptions,
            headers,
          });
        }
      } catch (error) {
        console.error('Token refresh failed:', error);
      }
    }
  }
  
  return response;
}

export async function apiJson<T = any>(
  url: string,
  options: RequestInit & { skipAuth?: boolean } = {}
): Promise<T> {
  const response = await apiCall(url, options);
  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }
  return response.json();
}
