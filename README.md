# 📝 Markdown Previewer

A simple, real-time Markdown Previewer built with **React**, **Vite**, and **Tailwind CSS**. Type Markdown on the left, and see the HTML preview on the right!

![screenshot](preview.png) <!-- Replace with your own screenshot if desired -->

---

## 🚀 Features

- Live preview of Markdown as you type
- GitHub-flavored markdown support via `marked`
- Clean responsive layout with Tailwind CSS
- Easy to extend with code highlighting, themes, or export

---

## 🛠️ Tech Stack

- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Marked](https://github.com/markedjs/marked)

---

## 📦 Installation

### Prerequisites
- Node.js v16+ (run `node -v` to check)

### Clone & Setup

```bash
# Clone this repo
git clone https://github.com/YOUR_USERNAME/markdown-previewer.git
cd markdown-previewer

# Install dependencies
npm install

# Start dev server
npm run dev

---

## 📋 API Endpoints

- GET /api/notes – Get all notes
- GET /api/notes/:id – Get a note by ID
- POST /api/notes – Create a note ({ title, content })
- PUT /api/notes/:id – Update a note
- DELETE /api/notes/:id – Delete a note

---

## 📦 Tech Stack

- Node.js
- Express.js

---

## 🧪 Test With

- Postman
- Insomnia
- curl