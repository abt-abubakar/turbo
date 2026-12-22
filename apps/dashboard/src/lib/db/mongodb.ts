import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;

const globalForMongoose = globalThis as {
  mongoosePromise?: Promise<typeof mongoose>;
};

export async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  if (!globalForMongoose.mongoosePromise) {
    globalForMongoose.mongoosePromise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });
  }

  return await globalForMongoose.mongoosePromise;
}
