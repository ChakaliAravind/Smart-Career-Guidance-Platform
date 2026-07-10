const { MongoClient } = require("mongodb");

const uri =
  "mongodb://chakaliaravind6_db_user:Mongo12345@ac-wnawnxc-shard-00-00.tgrz1rc.mongodb.net:27017,ac-wnawnxc-shard-00-01.tgrz1rc.mongodb.net:27017,ac-wnawnxc-shard-00-02.tgrz1rc.mongodb.net:27017/?ssl=true&replicaSet=atlas-hlrlmz-shard-0&authSource=admin&appName=Cluster0";

const client = new MongoClient(uri);

async function testConnection() {
  try {
    await client.connect();
    console.log("✅ MongoDB Connection SUCCESS");
  } catch (err) {
    console.error("❌ Connection failed:", err);
  } finally {
    await client.close();
  }
}

testConnection();