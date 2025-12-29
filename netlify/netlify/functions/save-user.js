const { MongoClient } = require('mongodb');

exports.handler = async (event) => {
  const client = new MongoClient(process.env.MONGODB_URI);
  try {
    await client.connect();
    const db = client.db("myDatabase");
    const collection = db.collection("users");

    if (event.httpMethod === "POST") {
      const data = JSON.parse(event.body);
      await collection.insertOne({ username: data.username });
      return { statusCode: 200, body: "Success" };
    }
  } catch (error) {
    return { statusCode: 500, body: error.toString() };
  } finally {
    await client.close();
  }
};