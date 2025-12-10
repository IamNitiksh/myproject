import mongoose from 'mongoose';

// Use only server-side env var for the DB connection to avoid leaking secrets
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

type Cache = { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };

declare global {
  // allow global cache across module reloads in dev
  // eslint-disable-next-line no-var
  var _mongooseCache: Cache | undefined;
}

const cached: Cache = global._mongooseCache ?? (global._mongooseCache = { conn: null, promise: null });

async function connectToDatabase() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    const opts = {};
    // assert MONGODB_URI is string when passing to mongoose.connect
    cached.promise = mongoose.connect(MONGODB_URI as string, opts).then((m) => m);
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export default connectToDatabase;
