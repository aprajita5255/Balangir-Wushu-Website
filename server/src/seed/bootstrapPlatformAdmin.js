import { fileURLToPath } from 'node:url';
import readline from 'node:readline';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { Role } from '../models/Role.js';
import { User } from '../models/User.js';
import { ensureBaselineData } from './seedData.js';

function askQuestion(rl, promptText) {
  return new Promise((resolve) => rl.question(promptText, (ans) => resolve(ans.trim())));
}

function askHidden(promptText) {
  if (!process.stdin.isTTY) {
    return Promise.reject(
      new Error('Interactive TTY terminal is required for secure hidden password input.')
    );
  }

  return new Promise((resolve, reject) => {
    const stdin = process.stdin;
    const stdout = process.stdout;
    const wasRaw = Boolean(stdin.isRaw);
    let value = '';

    const cleanup = () => {
      stdin.removeListener('data', onData);
      if (typeof stdin.setRawMode === 'function') {
        stdin.setRawMode(wasRaw);
      }
      stdin.pause();
    };

    const onData = (chunk) => {
      const str = chunk.toString('utf8');
      for (let i = 0; i < str.length; i += 1) {
        const ch = str[i];
        if (ch === '\u0003') {
          cleanup();
          stdout.write('\n');
          reject(new Error('Bootstrap cancelled by user.'));
          return;
        }
        if (ch === '\r' || ch === '\n') {
          cleanup();
          stdout.write('\n');
          resolve(value);
          return;
        }
        if (ch === '\u007f' || ch === '\b') {
          if (value.length > 0) {
            value = value.slice(0, -1);
            stdout.write('\b \b');
          }
          continue;
        }
        if (ch === '\u001b') {
          break;
        }
        if (ch >= ' ' && ch !== '\u007f') {
          value += ch;
          stdout.write('*');
        }
      }
    };

    stdout.write(promptText);
    if (typeof stdin.setRawMode === 'function') {
      stdin.setRawMode(true);
    }
    stdin.resume();
    stdin.on('data', onData);
  });
}

async function runBootstrap() {
  if (process.argv.slice(2).length > 0) {
    throw new Error('Do not pass credentials as command-line arguments.');
  }

  dotenv.config({ path: fileURLToPath(new URL('../../.env', import.meta.url)), quiet: true });
  await connectDB(process.env.MONGODB_URI);

  try {
    const existingAdmin = await User.findOne({ isPlatformAdmin: true }).select('_id email');
    if (existingAdmin) {
      throw new Error(
        `A Platform Admin account already exists (${existingAdmin.email}). Use recoverPlatformAdmin.js for password recovery.`
      );
    }

    let platformRole = await Role.findOne({ isPlatformAdmin: true });
    if (!platformRole) {
      await ensureBaselineData();
      platformRole = await Role.findOne({ isPlatformAdmin: true });
    }
    if (!platformRole) {
      throw new Error('Platform Admin role not found.');
    }

    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    const name = await askQuestion(rl, 'Platform Admin full name: ');
    const email = (await askQuestion(rl, 'Platform Admin email: ')).toLowerCase();
    rl.close();

    if (!name || !email || !email.includes('@')) {
      throw new Error('Valid name and email are required.');
    }

    const password = await askHidden('New password (min 8 chars): ');
    const confirm = await askHidden('Confirm password: ');

    if (!password || password.length < 8) {
      throw new Error('Password must be at least 8 characters.');
    }
    if (password !== confirm) {
      throw new Error('Passwords do not match.');
    }

    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: platformRole._id,
      isPlatformAdmin: true,
      isActive: true,
      passwordChangedAt: new Date(),
    });

    await Role.findByIdAndUpdate(platformRole._id, { $inc: { assignedUserCount: 1 } });

    const created = await User.findById(user._id).select('_id email isPlatformAdmin isActive');
    if (!created || !created.isPlatformAdmin) {
      throw new Error('Platform Admin creation could not be verified.');
    }

    console.log(
      `Platform Admin created and verified successfully (ID: ${created._id}, email: ${created.email}).`
    );
  } finally {
    await mongoose.disconnect();
  }
}

runBootstrap().catch((err) => {
  console.error('Bootstrap failed:', err.message);
  process.exit(1);
});
