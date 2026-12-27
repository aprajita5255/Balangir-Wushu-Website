import { useState, useEffect, useCallback } from 'react';
import { adminApi } from '../services/adminApi.js';

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadUser = useCallback(async () => {
    try {
      const { user: u } = await adminApi.auth.me();
      setUser(u);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    Promise.resolve()
      .then(() => loadUser())
      .then(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [loadUser]);

  const login = async (credentials) => {
    setLoading(true);
    setError(null);
    try {
      const { user: u } = await adminApi.auth.login(credentials);
      setUser(u);
      return u;
    } catch (err) {
      setError(err.message || 'Login failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await adminApi.auth.logout();
    } catch {
      // Ignore logout errors - always clear local state
    }
    setUser(null);
  };

  const changePassword = async (data) => {
    setError(null);
    try {
      await adminApi.auth.changePassword(data);
      return true;
    } catch (err) {
      setError(err.message || 'Password change failed');
      throw err;
    }
  };

  const forgotPassword = async (data) => {
    setError(null);
    try {
      await adminApi.auth.forgotPassword(data);
      return true;
    } catch (err) {
      setError(err.message || 'Failed to send reset instructions');
      throw err;
    }
  };

  const resetPassword = async (token, data) => {
    setError(null);
    try {
      await adminApi.auth.resetPassword(token, data);
      return true;
    } catch (err) {
      setError(err.message || 'Password reset failed');
      throw err;
    }
  };

  return {
    user,
    loading,
    error,
    login,
    logout,
    changePassword,
    forgotPassword,
    resetPassword,
    isAuthenticated: !!user,
    isPlatformAdmin: user?.isPlatformAdmin === true,
  };
}
