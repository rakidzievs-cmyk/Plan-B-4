// User management utilities
export interface User {
  id: string;
  password: string;
  totalHours: number;
  totalPoints: number;
  createdAt: string;
  lastActivity: string;
  history: { date: string; hours: number; points: number }[];
}

export interface Admin {
  username: string;
  password: string;
  createdBy: string;
  createdAt: string;
}

const USERS_KEY = "planb_users";
const DELETED_IDS_KEY = "planb_deleted_ids";
const NEXT_ID_KEY = "planb_next_user_id";
const ADMINS_KEY = "planb_admins";

export const getUsers = (): User[] => {
  const stored = localStorage.getItem(USERS_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveUsers = (users: User[]) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const getDeletedIds = (): string[] => {
  const stored = localStorage.getItem(DELETED_IDS_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveDeletedIds = (ids: string[]) => {
  localStorage.setItem(DELETED_IDS_KEY, JSON.stringify(ids));
};

export const getNextUserId = (): string => {
  // First check if there are any deleted IDs to reuse
  const deletedIds = getDeletedIds();
  if (deletedIds.length > 0) {
    // Sort numerically and take the smallest
    deletedIds.sort((a, b) => parseInt(a) - parseInt(b));
    const reusedId = deletedIds.shift()!;
    saveDeletedIds(deletedIds);
    return reusedId;
  }
  
  // Otherwise, get the next sequential ID
  const stored = localStorage.getItem(NEXT_ID_KEY);
  const nextId = stored ? parseInt(stored) : 1;
  localStorage.setItem(NEXT_ID_KEY, String(nextId + 1));
  return String(nextId).padStart(2, "0");
};

export const generatePassword = (): string => {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  let password = "";
  for (let i = 0; i < 8; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
};

export const calculatePoints = (hours: number): number => {
  return (hours * (hours + 1)) / 2;
};

export const createUser = (): { userId: string; password: string } => {
  const users = getUsers();
  const userId = getNextUserId();
  const password = generatePassword();
  
  const newUser: User = {
    id: userId,
    password,
    totalHours: 0,
    totalPoints: 0,
    createdAt: new Date().toISOString().split("T")[0],
    lastActivity: new Date().toISOString().split("T")[0],
    history: [],
  };
  
  users.push(newUser);
  saveUsers(users);
  
  return { userId, password };
};

export const getUserById = (userId: string): User | undefined => {
  const users = getUsers();
  return users.find(u => u.id === userId);
};

export const updateUser = (userId: string, updates: Partial<User>) => {
  const users = getUsers();
  const userIndex = users.findIndex(u => u.id === userId);
  if (userIndex !== -1) {
    users[userIndex] = { ...users[userIndex], ...updates };
    saveUsers(users);
    return users[userIndex];
  }
  return null;
};

export const deleteUser = (userId: string) => {
  const users = getUsers();
  const filtered = users.filter(u => u.id !== userId);
  saveUsers(filtered);
  
  // Add the deleted ID to the pool for reuse
  const deletedIds = getDeletedIds();
  if (!deletedIds.includes(userId)) {
    deletedIds.push(userId);
    saveDeletedIds(deletedIds);
  }
};

// Admin management
export const getAdmins = (): Admin[] => {
  const stored = localStorage.getItem(ADMINS_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveAdmins = (admins: Admin[]) => {
  localStorage.setItem(ADMINS_KEY, JSON.stringify(admins));
};

export const createAdmin = (username: string, password: string, createdBy: string): boolean => {
  const admins = getAdmins();
  // Check if username already exists
  if (admins.some(a => a.username === username) || username === "admin") {
    return false;
  }
  
  const newAdmin: Admin = {
    username,
    password,
    createdBy,
    createdAt: new Date().toISOString().split("T")[0],
  };
  
  admins.push(newAdmin);
  saveAdmins(admins);
  return true;
};

export const validateAdmin = (username: string, password: string): { valid: boolean; isMainAdmin: boolean } => {
  // Check main admin
  const storedAdminPassword = localStorage.getItem("adminPassword") || "Plan_B.Veles";
  if (username === "admin" && password === storedAdminPassword) {
    return { valid: true, isMainAdmin: true };
  }
  
  // Check created admins
  const admins = getAdmins();
  const admin = admins.find(a => a.username === username && a.password === password);
  if (admin) {
    return { valid: true, isMainAdmin: false };
  }
  
  return { valid: false, isMainAdmin: false };
};

export const addPlaySession = (userId: string, hours: number) => {
  const users = getUsers();
  const userIndex = users.findIndex(u => u.id === userId);
  if (userIndex !== -1) {
    const points = calculatePoints(hours);
    const entry = {
      date: new Date().toISOString().split("T")[0],
      hours,
      points,
    };
    users[userIndex] = {
      ...users[userIndex],
      totalHours: users[userIndex].totalHours + hours,
      totalPoints: users[userIndex].totalPoints + points,
      lastActivity: entry.date,
      history: [entry, ...users[userIndex].history],
    };
    saveUsers(users);
    return users[userIndex];
  }
  return null;
};
