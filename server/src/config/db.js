const mongoose = require('mongoose');

// Reuse the same Mongo connection between serverless invocations.
// In a long-running Node process this is just a single connection;
// in Vercel/Lambda it survives across warm cold-starts via globalThis.
let cached = globalThis.__carbonMitraMongoose;
if (!cached) {
  cached = globalThis.__carbonMitraMongoose = { conn: null, promise: null };
}

async function connectDB(uri) {
  if (!uri) {
    console.warn('[db] MONGODB_URI is not set; DB-dependent routes will fail.');
    return null;
  }

  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    mongoose.set('strictQuery', true);
    cached.promise = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: 8000,
        bufferCommands: false,
      })
      .then((m) => {
        console.log('[db] MongoDB connected');
        return m;
      })
      .catch((err) => {
        cached.promise = null;
        console.error('[db] MongoDB connection error:', err.message);
        throw err;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch {
    // swallow here so callers can decide; readyState will reflect failure.
    cached.conn = null;
  }
  return cached.conn;
}

module.exports = connectDB;
