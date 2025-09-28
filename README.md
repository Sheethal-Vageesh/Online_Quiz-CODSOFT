# Online Quiz Maker (HTML/CSS/JavaScript)

A fully client-side quiz platform that lets users register, create quizzes (multiple-choice), take quizzes one question at a time, and view results immediately. Data is stored in `localStorage` for simplicity.

## Features
- Home page with quick actions
- User auth: register, login, logout (stored locally)
- Create quizzes with dynamic questions/options and a single correct answer
- Browse quizzes with metadata and attempt count
- Take quizzes (one question per screen) with progress
- Results page showing score and correct answers
- Responsive UI for mobile and desktop

## Tech Stack
- HTML, CSS, JavaScript (no frameworks)
- Storage: `localStorage`

## Project Structure
```
Online-Quiz/
  index.html
  login.html
  register.html
  create.html
  list.html
  take.html
  results.html
  assets/
    css/
      styles.css
    js/
      app.js
      auth.js
  README.md
```

## Getting Started
1. Download or clone this folder to your machine.
2. Open `index.html` in your browser.
   - Windows: Right-click `index.html` → Open with → Your browser
   - Or run a local server (recommended for navigation):

```bash
# Using PowerShell (if you have Python 3):
python -m http.server 8000
# Then open http://localhost:8000 in your browser
```

## Usage
- Register on `register.html`, then you will be logged in automatically.
- Create a quiz on `create.html` by adding questions and options, then save.
- Browse quizzes on `list.html` and click Take Quiz.
- After finishing, you’ll be redirected to `results.html` showing your score and answers.

## Data Model (localStorage)
- `qm_users`: Array of users `{ id, username, passwordHash, createdAt }`
- `qm_sessions`: `{ currentUserId }`
- `qm_quizzes`: Array of quizzes `{ id, ownerId, title, description, createdAt, questions }`
- `questions`: Array of `{ prompt, options: [{ text }], correctIndex }`
- `qm_attempts`: Array of `{ id, quizId, userId|null, answers:number[], score, createdAt }`

## Notes
- This is a demo app; passwords are hashed with a very simple hash and stored locally. Do not use real credentials.
- To reset the app, clear your browser `localStorage` for this site.

## License
MIT
