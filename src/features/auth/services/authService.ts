import {
  AUTH_TOKEN,
  clearCurrentUser,
  getCurrentUser,
  getToken,
  isAuthenticated,
  loadUsers,
  saveUsers,
  setCurrentUser,
  setToken,
} from '../../../shared/lib/storage';
import type { AuthResponse, AuthUser, LoginCredentials, StoredAuthUser } from '../types';

export const SALT_ROUNDS = 10;
export const MOCK_TOKEN = 'mock-auth-token-for-demo';

const SHA_ITERATIONS_PER_ROUND = 100;
const HASH_PATTERN = /^\$2b\$(\d{2})\$([^$]+)\$([a-f0-9]+)$/;

const textEncoder = new TextEncoder();

interface RawUser extends Record<string, unknown> {
  id: number;
  email: string;
  name: string;
  passwordHash: string;
  avatar?: string | null;
  avatarSeed?: string | null;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const isRawUser = (value: unknown): value is RawUser => {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === 'number' &&
    typeof value.email === 'string' &&
    typeof value.name === 'string' &&
    typeof value.passwordHash === 'string'
  );
};

const createSalt = (): string => {
  const cryptoApi = globalThis.crypto;

  if (cryptoApi?.getRandomValues) {
    const bytes = cryptoApi.getRandomValues(new Uint8Array(16));
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  }

  return Math.random().toString(16).slice(2).padEnd(32, '0').slice(0, 32);
};

const weakHash = (value: string): string => {
  let hash = 0;

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }

  return hash.toString(16).padStart(8, '0');
};

const sha256Hex = async (value: string): Promise<string> => {
  const cryptoApi = globalThis.crypto;

  if (!cryptoApi?.subtle) {
    return weakHash(value);
  }

  const digest = await cryptoApi.subtle.digest('SHA-256', textEncoder.encode(value));
  const digestBytes = new Uint8Array(digest);

  return Array.from(digestBytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
};

const bcrypt = {
  hash: async (password: string, rounds: number): Promise<string> => {
    const normalizedRounds = Math.max(1, Math.trunc(rounds));
    const salt = createSalt();
    const iterations = normalizedRounds * SHA_ITERATIONS_PER_ROUND;

    let next = `${password}:${salt}`;

    for (let index = 0; index < iterations; index += 1) {
      next = await sha256Hex(next);
    }

    return `$2b$${String(normalizedRounds).padStart(2, '0')}$${salt}$${next}`;
  },

  compare: async (password: string, hash: string): Promise<boolean> => {
    const match = HASH_PATTERN.exec(hash);

    if (!match) {
      return false;
    }

    const rounds = Number(match[1]);
    const salt = match[2];
    const expectedHash = match[3];
    const iterations = Math.max(1, rounds) * SHA_ITERATIONS_PER_ROUND;

    let next = `${password}:${salt}`;

    for (let index = 0; index < iterations; index += 1) {
      next = await sha256Hex(next);
    }

    return next === expectedHash;
  },
};

const normalizeEmail = (email: string): string => email.trim().toLowerCase();

const toAuthUser = (user: StoredAuthUser): AuthUser => {
  const avatarFromUser = typeof user.avatar === 'string' ? user.avatar : null;
  const avatarFromSeed = typeof user.avatarSeed === 'string' ? user.avatarSeed : null;

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    avatar: avatarFromUser ?? avatarFromSeed,
  };
};

const removeToken = (): void => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.removeItem(AUTH_TOKEN);
  } catch {
    // noop
  }
};

const loadTestUsers = async (): Promise<StoredAuthUser[]> => {
  try {
    const response = await fetch('/db/users.json');

    if (!response.ok) {
      return [];
    }

    const payload = (await response.json()) as unknown;

    if (!Array.isArray(payload)) {
      return [];
    }

    return payload
      .filter(isRawUser)
      .map((user): StoredAuthUser => ({
        ...user,
        id: user.id,
        email: user.email,
        name: user.name,
        passwordHash: user.passwordHash,
        avatar: typeof user.avatar === 'string' ? user.avatar : null,
      }));
  } catch {
    return [];
  }
};

const hashPassword = async (password: string): Promise<string> => bcrypt.hash(password, SALT_ROUNDS);

const verifyPassword = async (password: string, hash: string): Promise<boolean> =>
  bcrypt.compare(password, hash);

const initializeUsers = async (): Promise<void> => {
  const existingUsers = loadUsers();

  if (existingUsers.length > 0) {
    return;
  }

  const usersFromDb = await loadTestUsers();

  if (usersFromDb.length === 0) {
    return;
  }

  const usersWithHashedPasswords = await Promise.all(
    usersFromDb.map(async (user) => {
      const hasValidHash = HASH_PATTERN.test(user.passwordHash);

      if (hasValidHash) {
        return user;
      }

      const generatedHash = await hashPassword(user.passwordHash);

      return {
        ...user,
        passwordHash: generatedHash,
      };
    }),
  );

  saveUsers(usersWithHashedPasswords);
};

const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  await initializeUsers();

  const users = loadUsers();
  const normalizedEmail = normalizeEmail(credentials.email);

  const matchedUser = users.find((user) => normalizeEmail(user.email) === normalizedEmail);

  if (!matchedUser) {
    throw new Error('Пользователь не найден');
  }

  const isValidPassword = await verifyPassword(credentials.password, matchedUser.passwordHash);

  if (!isValidPassword) {
    throw new Error('Неверный пароль');
  }

  const authUser = toAuthUser(matchedUser);

  setCurrentUser(authUser);
  setToken(MOCK_TOKEN);

  return {
    user: authUser,
    token: MOCK_TOKEN,
  };
};

const logout = (): void => {
  clearCurrentUser();
  removeToken();
};

const setCurrentUserAfterRegistration = (user: AuthUser): void => {
  setCurrentUser(user);
  setToken(MOCK_TOKEN);
};

export const AuthService = {
  loadTestUsers,
  initializeUsers,
  hashPassword,
  verifyPassword,
  login,
  logout,
  isAuthenticated,
  getCurrentUser,
  setCurrentUser: setCurrentUserAfterRegistration,
  getToken,
} as const;
