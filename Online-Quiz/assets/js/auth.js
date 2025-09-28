// Simple localStorage auth: register, login

function registerUser({ username, password }) {
  const users = QM.readJSON(QM.STORAGE_KEYS.users, []);
  const exists = users.some(u => u.username.toLowerCase() === username.toLowerCase());
  if (exists) {
    return { ok: false, message: 'Username already exists' };
  }
  const user = { id: QM.generateId('user'), username, passwordHash: simpleHash(password), createdAt: Date.now() };
  users.push(user);
  QM.writeJSON(QM.STORAGE_KEYS.users, users);
  QM.setCurrentUser(user.id);
  return { ok: true, user };
}

function loginUser({ username, password }) {
  const users = QM.readJSON(QM.STORAGE_KEYS.users, []);
  const user = users.find(u => u.username.toLowerCase() === username.toLowerCase());
  if (!user) return { ok: false, message: 'Invalid credentials' };
  if (user.passwordHash !== simpleHash(password)) return { ok: false, message: 'Invalid credentials' };
  QM.setCurrentUser(user.id);
  return { ok: true, user };
}

function simpleHash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = Math.imul(31, h) + str.charCodeAt(i) | 0;
  return `h${h >>> 0}`;
}

window.Auth = { registerUser, loginUser };


