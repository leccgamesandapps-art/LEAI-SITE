/**
 * Simple in-memory store for LEAI SITE.
 * NOTE: On Vercel serverless this is per-instance and not fully persistent across cold starts.
 * For production, replace with Vercel KV, Neon Postgres, Turso, or similar.
 */

import { User, ApiKey, UsageRecord } from "./types";
import { randomUUID } from "crypto";

declare global {
  // eslint-disable-next-line no-var
  var __leaiStore: {
    users: Map<string, User>;
    usersByEmail: Map<string, string>;
    usersByUsername: Map<string, string>;
    apiKeys: Map<string, ApiKey>;
    usage: UsageRecord[];
  } | undefined;
}

function getStore() {
  if (!global.__leaiStore) {
    global.__leaiStore = {
      users: new Map(),
      usersByEmail: new Map(),
      usersByUsername: new Map(),
      apiKeys: new Map(),
      usage: [],
    };
  }
  return global.__leaiStore;
}

export const db = {
  createUser(data: Omit<User, "id" | "createdAt">): User {
    const store = getStore();
    const id = randomUUID();
    const user: User = {
      id,
      ...data,
      createdAt: new Date().toISOString(),
    };
    store.users.set(id, user);
    store.usersByEmail.set(data.email.toLowerCase(), id);
    store.usersByUsername.set(data.username.toLowerCase(), id);
    return user;
  },

  getUserById(id: string): User | undefined {
    return getStore().users.get(id);
  },

  getUserByEmail(email: string): User | undefined {
    const id = getStore().usersByEmail.get(email.toLowerCase());
    return id ? getStore().users.get(id) : undefined;
  },

  getUserByUsername(username: string): User | undefined {
    const id = getStore().usersByUsername.get(username.toLowerCase());
    return id ? getStore().users.get(id) : undefined;
  },

  updateUser(id: string, updates: Partial<User>): User | undefined {
    const store = getStore();
    const user = store.users.get(id);
    if (!user) return undefined;
    const updated = { ...user, ...updates };
    store.users.set(id, updated);
    return updated;
  },

  deleteUser(id: string): boolean {
    const store = getStore();
    const user = store.users.get(id);
    if (!user) return false;
    store.users.delete(id);
    store.usersByEmail.delete(user.email.toLowerCase());
    store.usersByUsername.delete(user.username.toLowerCase());
    // Use Array.from to avoid downlevelIteration requirement
    Array.from(store.apiKeys.entries()).forEach(([kid, key]) => {
      if (key.userId === id) store.apiKeys.delete(kid);
    });
    return true;
  },

  createApiKey(data: Omit<ApiKey, "id" | "createdAt" | "status">): ApiKey {
    const store = getStore();
    const id = randomUUID();
    const key: ApiKey = {
      id,
      ...data,
      createdAt: new Date().toISOString(),
      status: "active",
    };
    store.apiKeys.set(id, key);
    return key;
  },

  getApiKeyById(id: string): ApiKey | undefined {
    return getStore().apiKeys.get(id);
  },

  getApiKeysByUser(userId: string): ApiKey[] {
    return Array.from(getStore().apiKeys.values()).filter((k) => k.userId === userId);
  },

  findApiKeyByPrefixAndHash(prefix: string, hash: string): ApiKey | undefined {
    return Array.from(getStore().apiKeys.values()).find(
      (k) => k.keyPrefix === prefix && k.keyHash === hash && k.status === "active"
    );
  },

  revokeApiKey(id: string, userId: string): boolean {
    const store = getStore();
    const key = store.apiKeys.get(id);
    if (!key || key.userId !== userId) return false;
    key.status = "revoked";
    store.apiKeys.set(id, key);
    return true;
  },

  addUsage(record: UsageRecord) {
    getStore().usage.push(record);
  },

  getUsageByUser(userId: string): UsageRecord[] {
    return getStore().usage.filter((u) => u.userId === userId);
  },

  getTotalRequests(userId: string): number {
    return getStore().usage.filter((u) => u.userId === userId).length;
  },
};
