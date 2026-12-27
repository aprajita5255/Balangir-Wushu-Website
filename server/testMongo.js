import dotenv from 'dotenv';
import dns from 'node:dns';
import mongoose from 'mongoose';
import { configureMongoDns, configureSystemCa, normalizeMongoUri } from './src/config/db.js';

dotenv.config({ quiet: true });

function formatSanitizedError(error) {
  const details = {
    name: error?.name || 'Error',
    code: error?.code || 'UNKNOWN',
    message: error?.message || 'Unknown error',
  };
  if (error?.reason) {
    details.topologyType = error.reason.type;
    if (error.reason.servers && typeof error.reason.servers.entries === 'function') {
      details.servers = [];
      for (const [address, desc] of error.reason.servers.entries()) {
        details.servers.push({
          address,
          type: desc?.type,
          errorName: desc?.error?.name,
          errorCode: desc?.error?.code,
          errorMessage: desc?.error?.message,
        });
      }
    }
  }
  return details;
}

async function testConnection() {
  try {
    const uri = normalizeMongoUri(process.env.MONGODB_URI);
    if (!uri) {
      throw new Error('MONGODB_URI is missing from .env file');
    }

    const configuredDns = configureMongoDns(process.env.MONGODB_DNS_SERVERS);
    const systemCaEnabled = configureSystemCa();

    console.log('DNS Servers:', configuredDns.length > 0 ? configuredDns : dns.getServers());
    console.log('System CA Store Enabled:', systemCaEnabled);
    console.log('Connecting to MongoDB Atlas...');

    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log('MongoDB connected successfully!');
    console.log('Database:', mongoose.connection.name);

    await mongoose.disconnect();
    console.log('MongoDB disconnected successfully!');
  } catch (error) {
    console.error('MongoDB connection failed!');
    console.error('Diagnostics:', JSON.stringify(formatSanitizedError(error), null, 2));
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect().catch(() => {});
  }
}

testConnection();
