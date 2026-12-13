import { MongoClient } from 'mongodb';
import { createMockMongoClient } from './mock-db';

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

let clientPromise: Promise<MongoClient> | undefined;

async function connectOrFallback(uri: string): Promise<MongoClient> {
  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 2000,
    connectTimeoutMS: 2000,
  });

  try {
    return await client.connect();
  } catch {
    await client.close().catch(() => {});
    return createMockMongoClient();
  }
}

function getClientPromise(): Promise<MongoClient> {
  if (clientPromise) {
    return clientPromise;
  }

  const uri = process.env.MONGODB_URI;
  const isHostedPreview = Boolean(process.env.APPLET_ID);

  // Direct TCP/SRV connections to external MongoDB clusters are unavailable in the preview container.
  if (!uri || isHostedPreview) {
    if (!global._mongoClientPromise) {
      global._mongoClientPromise = Promise.resolve(createMockMongoClient());
    }
    clientPromise = global._mongoClientPromise;
    return clientPromise;
  }

  if (process.env.NODE_ENV === 'development') {
    if (!global._mongoClientPromise) {
      global._mongoClientPromise = connectOrFallback(uri);
    }
    clientPromise = global._mongoClientPromise;
  } else {
    clientPromise = connectOrFallback(uri);
  }

  return clientPromise;
}

// Export a function that returns the client promise instead of the promise itself
export default function getClient(): Promise<MongoClient> {
  return getClientPromise();
}