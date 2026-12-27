import { describe, it, expect, vi } from 'vitest';
import {
  normalizeMongoUri,
  parseDnsServers,
  configureMongoDns,
  configureSystemCa,
  connectDB,
} from '../config/db.js';

describe('MongoDB URI normalization', () => {
  it('collapses extra slashes before database name and trims whitespace', () => {
    expect(normalizeMongoUri('  mongodb+srv://user:pass@cluster.mongodb.net//bdwa?retryWrites=true  ')).toBe(
      'mongodb+srv://user:pass@cluster.mongodb.net/bdwa?retryWrites=true'
    );
  });

  it('returns empty string for missing URI', () => {
    expect(normalizeMongoUri('')).toBe('');
    expect(normalizeMongoUri(undefined)).toBe('');
  });
});

describe('MONGODB_DNS_SERVERS parsing and configuration', () => {
  it('parses comma-separated DNS servers and trims whitespace', () => {
    expect(parseDnsServers(' 8.8.8.8 , 1.1.1.1 ')).toEqual(['8.8.8.8', '1.1.1.1']);
    expect(parseDnsServers('2001:4860:4860::8888, 8.8.4.4:53')).toEqual([
      '2001:4860:4860::8888',
      '8.8.4.4:53',
    ]);
  });

  it('returns empty array and does not override system DNS when absent or blank', () => {
    const dnsMock = { setServers: vi.fn() };
    expect(configureMongoDns(undefined, dnsMock)).toEqual([]);
    expect(configureMongoDns('   ', dnsMock)).toEqual([]);
    expect(dnsMock.setServers).not.toHaveBeenCalled();
  });

  it('calls dns.setServers when MONGODB_DNS_SERVERS is configured', () => {
    const dnsMock = { setServers: vi.fn() };
    const result = configureMongoDns('8.8.8.8, 1.1.1.1', dnsMock);
    expect(result).toEqual(['8.8.8.8', '1.1.1.1']);
    expect(dnsMock.setServers).toHaveBeenCalledTimes(1);
    expect(dnsMock.setServers).toHaveBeenCalledWith(['8.8.8.8', '1.1.1.1']);
  });

  it('rejects invalid or empty DNS entries with a clear error', () => {
    expect(() => parseDnsServers('not-an-ip')).toThrow('Invalid MONGODB_DNS_SERVERS entry');
    expect(() => parseDnsServers('8.8.8.8,')).toThrow('Invalid MONGODB_DNS_SERVERS entry');
    expect(() => parseDnsServers('8.8.8.8:99999')).toThrow('Invalid MONGODB_DNS_SERVERS entry');
  });
});

describe('connectDB initialization order and error handling', () => {
  it('configures DNS before calling mongoose.connect()', async () => {
    const callOrder = [];
    const dnsMock = {
      setServers: vi.fn(() => callOrder.push('dns.setServers')),
    };
    const mongooseMock = {
      connection: { name: 'bdwa_test' },
      connect: vi.fn(async () => {
        callOrder.push('mongoose.connect');
      }),
    };

    await connectDB('mongodb+srv://user:pass@cluster.example.net/bdwa_test', {
      dnsServers: '8.8.8.8,1.1.1.1',
      dnsModule: dnsMock,
      mongooseClient: mongooseMock,
    });

    expect(callOrder).toEqual(['dns.setServers', 'mongoose.connect']);
    expect(mongooseMock.connect).toHaveBeenCalledWith(
      'mongodb+srv://user:pass@cluster.example.net/bdwa_test'
    );
  });

  it('does not call dns.setServers when dnsServers is not configured', async () => {
    const dnsMock = { setServers: vi.fn() };
    const mongooseMock = {
      connection: { name: 'bdwa_test' },
      connect: vi.fn(async () => {}),
    };

    await connectDB('mongodb://localhost:27017/bdwa_test', {
      dnsServers: '',
      dnsModule: dnsMock,
      mongooseClient: mongooseMock,
    });

    expect(dnsMock.setServers).not.toHaveBeenCalled();
    expect(mongooseMock.connect).toHaveBeenCalledTimes(1);
  });

  it('throws when MONGODB_URI is missing', async () => {
    await expect(connectDB('')).rejects.toThrow('MONGODB_URI is missing');
  });

  it('merges system CA certificates when supported by Node TLS', () => {
    const tlsMock = {
      getCACertificates: vi.fn((type) => [type === 'default' ? 'DEFAULT_CA' : 'SYSTEM_CA']),
      setDefaultCACertificates: vi.fn(),
    };
    expect(configureSystemCa(tlsMock)).toBe(true);
    expect(tlsMock.setDefaultCACertificates).toHaveBeenCalledWith(['DEFAULT_CA', 'SYSTEM_CA']);
  });

  it('propagates connection errors from mongoose.connect()', async () => {
    const dnsMock = { setServers: vi.fn() };
    const mongooseMock = {
      connection: { name: '' },
      connect: vi.fn(async () => {
        throw new Error('Authentication failed');
      }),
    };

    await expect(
      connectDB('mongodb+srv://user:pass@cluster.example.net/bdwa_test', {
        dnsServers: '8.8.8.8',
        dnsModule: dnsMock,
        mongooseClient: mongooseMock,
      })
    ).rejects.toThrow('Authentication failed');
  });
});
