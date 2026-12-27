import mongoose from 'mongoose';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { User } from '../models/User.js';
import { Role } from '../models/Role.js';
import bcrypt from 'bcryptjs';

function escapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function permissionSet(role) {
  const set = new Set();
  if (!role) return set;
  (role.permissions || []).forEach((p) => {
    (p.actions || []).forEach((action) => set.add(`${p.page}:${action}`));
  });
  return set;
}

function targetRolePermissionsAreGrantable(targetRole, requesterSet) {
  if (!targetRole) return false;
  for (const p of targetRole.permissions || []) {
    for (const action of p.actions || []) {
      if (!requesterSet.has(`${p.page}:${action}`)) return false;
    }
  }
  return true;
}

async function getRequesterRole(requester) {
  if (!requester || !requester.role) return null;
  const roleId = requester.role._id || requester.role;
  return Role.findById(roleId);
}

export const getUsers = asyncHandler(async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 20));
  const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
  const skip = (page - 1) * limit;
  const filter = {};
  if (search) {
    const safeSearch = escapeRegex(search);
    filter.$or = [
      { name: { $regex: safeSearch, $options: 'i' } },
      { email: { $regex: safeSearch, $options: 'i' } },
    ];
  }
  const users = await User.find(filter)
    .select('-password')
    .populate('role', 'name permissions isPlatformAdmin')
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });
  const total = await User.countDocuments(filter);
  res.json({ status: 'success', results: users.length, total, page, limit, data: users });
});

export const createUser = asyncHandler(async (req, res) => {
  const { name, email, password, role: roleId, isPlatformAdmin, isActive } = req.body;
  if (!name || !email || !password || !roleId) {
    throw new AppError('Name, email, password and role are required', 400);
  }
  if (typeof password !== 'string' || password.length < 8) {
    throw new AppError('Password must be at least 8 characters', 400);
  }
  if (!mongoose.isValidObjectId(roleId)) {
    throw new AppError('Invalid role ID', 400);
  }
  const existing = await User.findOne({ email });
  if (existing) throw new AppError('Email already exists', 400);

  const requesterRole = await getRequesterRole(req.user);
  const requesterSet = permissionSet(requesterRole);

  if (!req.user.isPlatformAdmin) {
    if (isPlatformAdmin === true) {
      throw new AppError('Only Platform Admin can grant Platform Admin status', 403);
    }
    const targetRole = await Role.findById(roleId);
    if (!targetRole) throw new AppError('Role not found', 404);
    if (!targetRolePermissionsAreGrantable(targetRole, requesterSet)) {
      throw new AppError('Cannot assign permissions you do not possess', 403);
    }
  }

  const salt = await bcrypt.genSalt(12);
  const user = await User.create({
    name,
    email,
    password: await bcrypt.hash(password, salt),
    role: roleId,
    isPlatformAdmin: isPlatformAdmin === true && req.user.isPlatformAdmin,
    isActive: isActive !== false,
    createdBy: req.user?.id,
    updatedBy: req.user?.id,
  });

  await Role.findByIdAndUpdate(roleId, { $inc: { assignedUserCount: 1 } });

  const created = await User.findById(user._id)
    .select('-password')
    .populate('role', 'name permissions');
  res.status(201).json({ status: 'success', data: created });
});

export const getUser = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new AppError('Invalid user ID', 400);
  }
  const user = await User.findById(req.params.id)
    .select('-password')
    .populate('role', 'name permissions isPlatformAdmin');
  if (!user) throw new AppError('User not found', 404);
  res.json({ status: 'success', data: user });
});

export const updateUser = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new AppError('Invalid user ID', 400);
  }
  const { name, email, role: roleId, isPlatformAdmin, isActive } = req.body;
  const user = await User.findById(req.params.id);
  if (!user) throw new AppError('User not found', 404);
  if (user.isPlatformAdmin && !req.user.isPlatformAdmin) {
    throw new AppError('Cannot modify Platform Admin accounts', 403);
  }
  if (String(req.params.id) === String(req.user._id) && !req.user.isPlatformAdmin) {
    if (isPlatformAdmin === true) {
      throw new AppError('You cannot grant yourself Platform Admin status', 403);
    }
  }

  const requesterRole = await getRequesterRole(req.user);
  const requesterSet = permissionSet(requesterRole);
  let previousRoleId = user.role;

  if (roleId && String(roleId) !== String(previousRoleId)) {
    if (!req.user.isPlatformAdmin) {
      const targetRole = await Role.findById(roleId);
      if (!targetRole) throw new AppError('Role not found', 404);
      if (!targetRolePermissionsAreGrantable(targetRole, requesterSet)) {
        throw new AppError('Cannot assign permissions you do not possess', 403);
      }
      if (String(req.params.id) === String(req.user._id)) {
        throw new AppError('You cannot change your own role', 403);
      }
    }
    previousRoleId = user.role;
  }

  if (isPlatformAdmin !== undefined && !req.user.isPlatformAdmin) {
    throw new AppError('Only Platform Admin can modify Platform Admin status', 403);
  }

  user.name = name || user.name;
  user.email = email || user.email;
  if (roleId) user.role = roleId;
  if (req.user.isPlatformAdmin && isPlatformAdmin !== undefined) {
    user.isPlatformAdmin = isPlatformAdmin;
  }
  user.isActive = isActive !== undefined ? isActive : user.isActive;
  user.updatedBy = req.user?.id;
  await user.save();

  if (roleId && String(roleId) !== String(previousRoleId)) {
    if (previousRoleId)
      await Role.findByIdAndUpdate(previousRoleId, { $inc: { assignedUserCount: -1 } });
    await Role.findByIdAndUpdate(roleId, { $inc: { assignedUserCount: 1 } });
  }

  const updated = await User.findById(user._id)
    .select('-password')
    .populate('role', 'name permissions');
  res.json({ status: 'success', data: updated });
});

export const deleteUser = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new AppError('Invalid user ID', 400);
  }
  const user = await User.findById(req.params.id);
  if (!user) throw new AppError('User not found', 404);
  if (user.isPlatformAdmin && !req.user.isPlatformAdmin) {
    throw new AppError('Cannot delete Platform Admin accounts', 403);
  }
  if (String(req.params.id) === String(req.user._id)) {
    throw new AppError('You cannot delete your own account', 400);
  }
  await User.findByIdAndDelete(req.params.id);
  await Role.findByIdAndUpdate(user.role, { $inc: { assignedUserCount: -1 } });
  res.json({ status: 'success', message: 'User deleted' });
});

export const toggleUserStatus = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new AppError('Invalid user ID', 400);
  }
  const user = await User.findById(req.params.id);
  if (!user) throw new AppError('User not found', 404);
  if (user.isPlatformAdmin && !req.user.isPlatformAdmin) {
    throw new AppError('Cannot modify Platform Admin accounts', 403);
  }
  if (String(req.params.id) === String(req.user._id) && !req.user.isPlatformAdmin) {
    throw new AppError('You cannot deactivate your own account', 400);
  }
  user.isActive = !user.isActive;
  user.updatedBy = req.user?.id;
  await user.save();
  res.json({ status: 'success', data: user });
});

export const getRoles = asyncHandler(async (req, res) => {
  const roles = await Role.find().sort({ name: 1 });
  res.json({ status: 'success', results: roles.length, data: roles });
});

export const createRole = asyncHandler(async (req, res) => {
  const { name, description, permissions } = req.body;
  if (!name) throw new AppError('Role name is required', 400);
  const existing = await Role.findOne({ name });
  if (existing) throw new AppError('Role name already exists', 400);

  const requesterRole = await getRequesterRole(req.user);
  const requesterSet = permissionSet(requesterRole);
  if (!req.user.isPlatformAdmin) {
    if (!targetRolePermissionsAreGrantable({ permissions }, requesterSet)) {
      throw new AppError('Cannot grant permissions you do not possess', 403);
    }
    if (isPlatformAdminRole(permissions)) {
      throw new AppError('Only Platform Admin can create Platform Admin roles', 403);
    }
  }

  const role = await Role.create({
    name,
    description,
    permissions: permissions || [],
    createdBy: req.user?.id,
    updatedBy: req.user?.id,
  });
  res.status(201).json({ status: 'success', data: role });
});

export const getRole = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new AppError('Invalid role ID', 400);
  }
  const role = await Role.findById(req.params.id);
  if (!role) throw new AppError('Role not found', 404);
  res.json({ status: 'success', data: role });
});

export const updateRole = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new AppError('Invalid role ID', 400);
  }
  const { name, description, permissions } = req.body;
  const role = await Role.findById(req.params.id);
  if (!role) throw new AppError('Role not found', 404);
  if (role.isSystem && !req.user.isPlatformAdmin) {
    throw new AppError('Cannot modify system roles', 403);
  }

  const requesterRole = await getRequesterRole(req.user);
  const requesterSet = permissionSet(requesterRole);
  if (!req.user.isPlatformAdmin && permissions) {
    if (!targetRolePermissionsAreGrantable({ permissions }, requesterSet)) {
      throw new AppError('Cannot grant permissions you do not possess', 403);
    }
    if (isPlatformAdminRole(permissions)) {
      throw new AppError('Only Platform Admin can assign Platform Admin permissions', 403);
    }
  }

  role.name = name || role.name;
  role.description = description || role.description;
  if (permissions) role.permissions = permissions;
  role.updatedBy = req.user?.id;
  await role.save();
  res.json({ status: 'success', data: role });
});

export const deleteRole = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    throw new AppError('Invalid role ID', 400);
  }
  const role = await Role.findById(req.params.id);
  if (!role) throw new AppError('Role not found', 404);
  if (role.isSystem) throw new AppError('Cannot delete system roles', 403);
  const assignedCount = await User.countDocuments({ role: role._id });
  if (assignedCount > 0) throw new AppError('Role is assigned to users; reassign them first', 400);
  await Role.findByIdAndDelete(req.params.id);
  res.json({ status: 'success', message: 'Role deleted' });
});

function isPlatformAdminRole(permissions) {
  if (!Array.isArray(permissions)) return false;
  return permissions.some((p) => p.page === 'look' && p.actions && p.actions.includes('edit'));
}
