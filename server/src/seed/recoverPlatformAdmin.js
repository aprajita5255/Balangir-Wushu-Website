import { fileURLToPath } from 'node:url';
import readline from 'node:readline';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { User } from '../models/User.js';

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
          reject(new Error('Recovery cancelled by user.'));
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
          // Ignore ANSI escape sequences (e.g., arrow keys)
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

async function runRecovery() {
  if (process.argv.slice(2).length > 0) {
    throw new Error('Do not pass passwords or arguments on the command line.');
  }

  dotenv.config({ path: fileURLToPath(new URL('../../.env', import.meta.url)), quiet: true });
  await connectDB(process.env.MONGODB_URI);

  try {
    const platformAdmins = await User.find({ isPlatformAdmin: true }).select(
      '_id name email role isPlatformAdmin'
    );
    if (platformAdmins.length === 0) {
      throw new Error('No Platform Admin account found. Run bootstrapPlatformAdmin.js first.');
    }

    let targetAdmin;
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

    if (platformAdmins.length === 1) {
      targetAdmin = platformAdmins[0];
      console.log(
        `Found Platform Admin: ${targetAdmin.name} (${targetAdmin.email}, ID: ${targetAdmin._id})`
      );
      const confirmEmail = (
        await askQuestion(rl, 'Confirm target email to proceed: ')
      ).toLowerCase();
      if (confirmEmail !== targetAdmin.email.toLowerCase()) {
        rl.close();
        throw new Error('Email confirmation did not match. Aborting recovery.');
      }
    } else {
      const email = (
        await askQuestion(rl, 'Multiple Platform Admins found. Enter exact target email: ')
      ).toLowerCase();
      targetAdmin = platformAdmins.find((u) => u.email.toLowerCase() === email);
      if (!targetAdmin) {
        rl.close();
        throw new Error('Target account not found or is not a Platform Admin. Aborting recovery.');
      }
    }
    rl.close();

    if (!targetAdmin.isPlatformAdmin) {
      throw new Error('Refusing to recover non-Platform-Admin account.');
    }

    const password = await askHidden('Enter new password (min 8 chars): ');
    const confirm = await askHidden('Confirm new password: ');

    if (!password || password.length < 8) {
      throw new Error('Password must be at least 8 characters.');
    }
    if (password !== confirm) {
      throw new Error('Passwords do not match.');
    }

    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);

    const updateResult = await User.updateOne(
      { _id: targetAdmin._id, isPlatformAdmin: true },
      {
        $set: {
          password: hashedPassword,
          passwordChangedAt: new Date(),
        },
        $unset: {
          passwordResetToken: '',
          passwordResetExpires: '',
        },
      }
    );

    if (updateResult?.matchedCount !== 1 || updateResult?.modifiedCount !== 1) {
      throw new Error('Password update failed: target Platform Admin record was not modified.');
    }

    const updatedUser = await User.findById(targetAdmin._id).select('+password');
    if (!updatedUser || !(await bcrypt.compare(password, updatedUser.password))) {
      throw new Error('Password verification failed after database update.');
    }

    console.log(
      `Platform Admin password updated and verified successfully for ${targetAdmin.email} (ID: ${targetAdmin._id}). Existing role and permissions preserved.`
    );
  } finally {
    await mongoose.disconnect();
  }
}

runRecovery().catch((err) => {
  console.error('Recovery failed:', err.message);
  process.exit(1);
});
