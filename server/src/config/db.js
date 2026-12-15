import dns from 'node:dns';
import mongoose from 'mongoose';

export async function connectDB(uri) {
  if (!uri) {
    throw new Error('MONGODB_URI is missing. Check server/.env');
  }

  const dnsServers = process.env.DNS_SERVERS;
  if (dnsServers && dnsServers.trim().length > 0) {
    const servers = dnsServers
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
    if (servers.length > 0) {
      // Optional: Set custom DNS servers only if MongoDB Atlas DNS resolution
      // fails on your network. Leave DNS_SERVERS empty to use system DNS.
      dns.setServers(servers);
    }
  }

  await mongoose.connect(uri);
  console.log(`Database connected: ${mongoose.connection.name}`);
}
