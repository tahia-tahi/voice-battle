import { MongoClient, ServerApiVersion } from "mongodb";

const uri = process.env.MONGO_URI;
const dbName = process.env.DB_NAME;

let client;
let clientPromise;

if (!uri) {
  throw new Error("Please define the MONGO_URI environment variable inside .env.local");
}

if (!dbName) {
  throw new Error("Please define the DB_NAME environment variable inside .env.local");
}

// Global is used here to preserve the client across hot reloads in development
if (process.env.NODE_ENV === "development") {
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      },
    });
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  client = new MongoClient(uri, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true,
    },
  });
  clientPromise = client.connect();
}

export async function getCollection(collectionName) {
  const client = await clientPromise;
  return client.db(dbName).collection(collectionName);
}
