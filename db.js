const { MongoClient } = require("mongodb");
const url = "mongodb://127.0.0.1:27017";

async function connectDB() {
  try {
    const client = new MongoClient(url);
    await client.connect();
    const db = client.db("instagram");
    console.log("DB is connected");

    return db;
  } catch (error) {
    console.error(error);
  }
}

module.exports = connectDB
