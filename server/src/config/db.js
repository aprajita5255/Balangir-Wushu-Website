import dns from 'node:dns';
import net from 'node:net';
import tls from 'node:tls';
import mongoose from 'mongoose';

export function normalizeMongoUri(uri) {
  const trimmed = String(uri || '').trim();
  if (!trimmed) {
    return '';
  }
  return trimmed.replace(/^(mongodb(?:\+srv)?:\/\/[^/?#]+)\/+([^?#]*)/i, (_, prefix, dbPart) => {
    const cleanDb = dbPart.replace(/^\/+/, '');
    return cleanDb ? `${prefix}/${cleanDb}` : `${prefix}/`;
  });
}

function isValidDnsEntry(entry) {
  if (net.isIP(entry) !== 0) {
    return true;
  }
  // Support IPv4:port or [IPv6]:port format accepted by dns.setServers
  const ipv4Port = entry.match(/^([^:]+):(\d+)$/);
  if (ipv4Port && net.isIP(ipv4Port[1]) === 4) {
    const port = Number(ipv4Port[2]);
    return port >= 1 && port <= 65535;
  }
  const ipv6Port = entry.match(/^\[([^\]]+)\]:(\d+)$/);
  if (ipv6Port && net.isIP(ipv6Port[1]) === 6) {
    const port = Number(ipv6Port[2]);
    return port >= 1 && port <= 65535;
  }
  return false;
}

export function parseDnsServers(rawValue) {
  if (rawValue === undefined || rawValue === null) {
    return [];
  }
  const trimmed = String(rawValue).trim();
  if (!trimmed) {
    return [];
  }
  const entries = trimmed.split(',').map((item) => item.trim());
  for (const entry of entries) {
    if (!entry || !isValidDnsEntry(entry)) {
      throw new Error(`Invalid MONGODB_DNS_SERVERS entry: "${entry}"`);
    }
  }
  return entries;
}

export function configureMongoDns(
  rawDnsServers = process.env.MONGODB_DNS_SERVERS,
  dnsModule = dns
) {
  const servers = parseDnsServers(rawDnsServers);
  if (servers.length > 0) {
    dnsModule.setServers(servers);
  }
  return servers;
}

export function configureSystemCa(tlsModule = tls) {
  if (
    typeof tlsModule?.getCACertificates === 'function' &&
    typeof tlsModule?.setDefaultCACertificates === 'function'
  ) {
    const combined = [
      ...tlsModule.getCACertificates('default'),
      ...tlsModule.getCACertificates('system'),
    ];
    tlsModule.setDefaultCACertificates(combined);
    return true;
  }
  return false;
}

export async function connectDB(uri, options = {}) {
  const normalizedUri = normalizeMongoUri(uri);
  if (!normalizedUri) {
    throw new Error('MONGODB_URI is missing. Check server/.env');
  }

  const {
    dnsServers = process.env.MONGODB_DNS_SERVERS,
    dnsModule = dns,
    tlsModule = tls,
    mongooseClient = mongoose,
  } = options;

  configureMongoDns(dnsServers, dnsModule);
  configureSystemCa(tlsModule);
  await mongooseClient.connect(normalizedUri);
  console.log(`Database connected: ${mongooseClient.connection.name}`);
}
