import { setActivePinia, createPinia } from 'pinia';
import { describe, it, expect, beforeEach } from 'vitest';
import { useUserStore } from '@/stores/userstore';

describe('User Store RBAC', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('should initialize with empty state', () => {
    const store = useUserStore();
    expect(store.token).toBe('');
    expect(store.userInfo).toBeNull();
    expect(store.permissions).toEqual([]);
  });

  it('should login and set user data', () => {
    const store = useUserStore();
    store.login('fake-token', { id: '1', name: 'Test', roles: ['admin'] }, ['edit', 'view']);
    
    expect(store.token).toBe('fake-token');
    expect(store.userInfo?.roles).toContain('admin');
    expect(store.permissions).toContain('edit');
  });

  it('should clear data on logout', () => {
    const store = useUserStore();
    store.login('fake-token', { id: '1', name: 'Test', roles: ['admin'] }, ['edit', 'view']);
    store.logout();
    
    expect(store.token).toBe('');
    expect(store.userInfo).toBeNull();
    expect(store.permissions).toEqual([]);
  });

  describe('hasRole', () => {
    it('should return false if user is not logged in', () => {
      const store = useUserStore();
      expect(store.hasRole('admin')).toBe(false);
    });

    it('should return true for empty required roles', () => {
      const store = useUserStore();
      store.login('token', { id: '1', name: 'Test', roles: ['user'] }, []);
      expect(store.hasRole([])).toBe(true);
    });

    it('should correctly evaluate single required role', () => {
      const store = useUserStore();
      store.login('token', { id: '1', name: 'Test', roles: ['user', 'manager'] }, []);
      
      expect(store.hasRole('manager')).toBe(true);
      expect(store.hasRole('admin')).toBe(false);
    });

    it('should correctly evaluate multiple required roles (OR logic)', () => {
      const store = useUserStore();
      store.login('token', { id: '1', name: 'Test', roles: ['user'] }, []);
      
      expect(store.hasRole(['admin', 'user'])).toBe(true);
      expect(store.hasRole(['admin', 'manager'])).toBe(false);
    });
  });

  describe('hasAnyPermission', () => {
    it('should return true for empty required permissions', () => {
      const store = useUserStore();
      expect(store.hasAnyPermission([])).toBe(true);
    });

    it('should correctly evaluate single required permission', () => {
      const store = useUserStore();
      store.login('token', { id: '1', name: 'Test', roles: [] }, ['read:doc', 'write:doc']);
      
      expect(store.hasAnyPermission('read:doc')).toBe(true);
      expect(store.hasAnyPermission('delete:doc')).toBe(false);
    });

    it('should correctly evaluate multiple required permissions (OR logic)', () => {
      const store = useUserStore();
      store.login('token', { id: '1', name: 'Test', roles: [] }, ['read:doc']);
      
      expect(store.hasAnyPermission(['read:doc', 'write:doc'])).toBe(true);
      expect(store.hasAnyPermission(['delete:doc', 'write:doc'])).toBe(false);
    });
  });

  describe('hasAllPermissions', () => {
    it('should return true for empty required permissions', () => {
      const store = useUserStore();
      expect(store.hasAllPermissions([])).toBe(true);
    });

    it('should correctly evaluate multiple required permissions (AND logic)', () => {
      const store = useUserStore();
      store.login('token', { id: '1', name: 'Test', roles: [] }, ['read:doc', 'write:doc']);
      
      expect(store.hasAllPermissions(['read:doc', 'write:doc'])).toBe(true);
      expect(store.hasAllPermissions(['read:doc', 'delete:doc'])).toBe(false);
    });
  });
});
