// Basic app utilities: storage, ids, navbar, router helpers

const STORAGE_KEYS = {
  users: 'qm_users',
  sessions: 'qm_sessions',
  quizzes: 'qm_quizzes',
  attempts: 'qm_attempts'
};

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    console.error('Failed to read storage', key, e);
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Failed to write storage', key, e);
  }
}

function generateId(prefix = 'id') {
  const rnd = Math.random().toString(36).slice(2, 8);
  const ts = Date.now().toString(36);
  return `${prefix}_${ts}_${rnd}`;
}

function escapeHTML(input) {
  const str = String(input ?? '');
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return str.replace(/[&<>"']/g, ch => map[ch]);
}

function getCurrentUser() {
  const sessions = readJSON(STORAGE_KEYS.sessions, {});
  const currentUserId = sessions.currentUserId || null;
  if (!currentUserId) return null;
  const users = readJSON(STORAGE_KEYS.users, []);
  return users.find(u => u.id === currentUserId) || null;
}

function setCurrentUser(userId) {
  const sessions = readJSON(STORAGE_KEYS.sessions, {});
  sessions.currentUserId = userId;
  writeJSON(STORAGE_KEYS.sessions, sessions);
}

function clearCurrentUser() {
  writeJSON(STORAGE_KEYS.sessions, {});
}

function setupNavbar() {
  const user = getCurrentUser();
  const loginLink = document.getElementById('loginLink');
  const registerLink = document.getElementById('registerLink');
  const logoutBtn = document.getElementById('logoutBtn');
  const requireAuthEls = document.querySelectorAll('[data-require-auth]');

  if (!loginLink || !registerLink || !logoutBtn) return;

  if (user) {
    loginLink.classList.add('hidden');
    registerLink.classList.add('hidden');
    logoutBtn.classList.remove('hidden');
    requireAuthEls.forEach(el => el.classList.remove('hidden'));
  } else {
    loginLink.classList.remove('hidden');
    registerLink.classList.remove('hidden');
    logoutBtn.classList.add('hidden');
    requireAuthEls.forEach(el => el.classList.remove('hidden'));
  }

  logoutBtn?.addEventListener('click', () => {
    clearCurrentUser();
    window.location.href = 'index.html';
  });
}

function requireAuthOrRedirect() {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = 'login.html';
    return null;
  }
  return user;
}

function wireHamburger() {
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('navLinks');
  if (!hamburger || !nav) return;
  hamburger.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}

// Quiz operations
function saveQuiz(quiz) {
  const quizzes = readJSON(STORAGE_KEYS.quizzes, []);
  quizzes.push(quiz);
  writeJSON(STORAGE_KEYS.quizzes, quizzes);
}

function updateQuiz(updatedQuiz) {
  const quizzes = readJSON(STORAGE_KEYS.quizzes, []);
  const idx = quizzes.findIndex(q => q.id === updatedQuiz.id);
  if (idx !== -1) {
    quizzes[idx] = updatedQuiz;
    writeJSON(STORAGE_KEYS.quizzes, quizzes);
  }
}

function getAllQuizzes() {
  return readJSON(STORAGE_KEYS.quizzes, []);
}

function getQuizById(quizId) {
  return getAllQuizzes().find(q => q.id === quizId) || null;
}

function recordAttempt(attempt) {
  const attempts = readJSON(STORAGE_KEYS.attempts, []);
  attempts.push(attempt);
  writeJSON(STORAGE_KEYS.attempts, attempts);
}

function getAttemptsByQuizId(quizId) {
  const attempts = readJSON(STORAGE_KEYS.attempts, []);
  return attempts.filter(a => a.quizId === quizId);
}

window.QM = {
  STORAGE_KEYS,
  readJSON,
  writeJSON,
  generateId,
  escapeHTML,
  getCurrentUser,
  setCurrentUser,
  clearCurrentUser,
  setupNavbar,
  requireAuthOrRedirect,
  wireHamburger,
  saveQuiz,
  updateQuiz,
  getAllQuizzes,
  getQuizById,
  recordAttempt,
  getAttemptsByQuizId
};


