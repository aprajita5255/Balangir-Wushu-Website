import { fileURLToPath, pathToFileURL } from 'node:url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { Permission } from '../models/Permission.js';
import { Role } from '../models/Role.js';
import { DEFAULT_PERMISSIONS } from './defaultPermissions.js';

export async function ensureDefaultPermissions(PermissionModel = Permission) {
  if (typeof PermissionModel?.updateOne !== 'function') {
    return 0;
  }
  let upserted = 0;
  for (const entry of DEFAULT_PERMISSIONS) {
    for (const action of entry.actions) {
      const res = await PermissionModel.updateOne(
        { page: entry.page, action },
        { $setOnInsert: { page: entry.page, action, description: `${entry.page}.${action}` } },
        { upsert: true }
      );
      if (res?.upsertedCount > 0) {
        upserted += 1;
      }
    }
  }
  return upserted;
}

export async function ensureDefaultRoles(RoleModel = Role) {
  if (typeof RoleModel?.findOne !== 'function' || typeof RoleModel?.create !== 'function') {
    return 0;
  }
  let created = 0;

  const platformAdminRole = await RoleModel.findOne({ isPlatformAdmin: true });
  if (!platformAdminRole) {
    await RoleModel.create({
      name: 'Platform Admin',
      description: 'Full system access',
      permissions: DEFAULT_PERMISSIONS.map((p) => ({ page: p.page, actions: p.actions })),
      isSystem: true,
      isPlatformAdmin: true,
    });
    created += 1;
  }

  const assocAdminRole = await RoleModel.findOne({ name: 'Association Admin' });
  if (!assocAdminRole) {
    await RoleModel.create({
      name: 'Association Admin',
      description: 'Manages BDWA website content',
      permissions: DEFAULT_PERMISSIONS.filter((p) => p.page !== 'look').map((p) => ({
        page: p.page,
        actions: p.actions,
      })),
      isSystem: true,
    });
    created += 1;
  }

  return created;
}

export async function seedDatabase(models = {}) {
  const { PermissionModel = Permission, RoleModel = Role } = models;
  const permissions = await ensureDefaultPermissions(PermissionModel);
  const roles = await ensureDefaultRoles(RoleModel);
  return { permissions, roles };
}

export async function ensureBaselineData(models = {}) {
  return seedDatabase(models);
}

async function runCli() {
  dotenv.config({ path: fileURLToPath(new URL('../../.env', import.meta.url)), quiet: true });
  await connectDB(process.env.MONGODB_URI);
  try {
    const summary = await seedDatabase();
    console.log('Idempotent seed completed:', summary);
  } finally {
    await mongoose.disconnect();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  runCli().catch((err) => {
    console.error('Seed failed:', err.message);
    process.exit(1);
  });
}
