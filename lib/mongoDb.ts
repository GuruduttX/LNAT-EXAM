import mongoose from "mongoose";
import connectDB from "@/lib/db";

/**
 * The connected MongoDB database, typed, for collections that have no Mongoose
 * model (CMS page edits, custom pages, the /mcp connector's OAuth records).
 */
export async function getDb() {
  await connectDB();
  const db = mongoose.connection.db;
  if (!db) throw new Error("The database is not connected.");
  return db;
}
