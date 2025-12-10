// This type should match the user object returned from your API
export interface AuthUser {
  id: string
  email: string
  name: string
  // This 'role' comes directly from your backend User model
  role: string
  createdAt: string
}

// This defines the functions and state available in your AuthProvider
export interface AuthContextType {
  user: AuthUser | null
  isLoading: boolean
  accessToken: string | null
  // The signUp function should match the fields required by your API
  signUp: (data: { email: string; password?: string; name: string; role?: string; skills?: string[] }) => Promise<void>
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
  // convenience checks
  isAdmin: () => boolean
}
