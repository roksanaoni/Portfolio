# Roksana Akter — Portfolio

A modern, dark-themed React portfolio website.

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher) — https://nodejs.org
- npm (comes with Node.js)

### Installation & Run

```bash
# 1. Extract the zip and open the folder
cd roksana-portfolio

# 2. Install dependencies
npm install

# 3. Start development server
npm start
```

The site will open at **http://localhost:3000**

---

## 📁 Project Structure

```
src/
├── assets/
│   └── profile.jpg         ← Replace with your actual photo
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Education.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── App.jsx
├── index.js
└── index.css
```

---

## ✏️ Customization

### Change Profile Photo
Replace `src/assets/profile.jpg` with your actual photo file.
Then in `Hero.jsx`, the `import profileImg` line will pick it up automatically.

### Update GitHub Links
In `src/components/Projects.jsx`, find each project object and update the `github` field:
```js
github: 'https://github.com/YOUR_USERNAME/YOUR_REPO',
```

### Add New Projects
In `src/components/Projects.jsx`, add a new object to the `projects` array:
```js
{
  num: 'Project 04',
  name: 'Your Project Name',
  desc: 'Description here.',
  tags: ['React', 'Node.js'],
  github: 'https://github.com/...',
},
```

---

## 🌐 Deploy for Free

### Option 1: Vercel (Recommended)
1. Push your code to GitHub
2. Go to https://vercel.com
3. Import your GitHub repo → Deploy!

### Option 2: Netlify
1. Run `npm run build`
2. Drag the `build/` folder to https://netlify.com/drop

---

## 🛠 Built With
- React 18
- Pure CSS (CSS Variables, no frameworks)
- Google Fonts (Playfair Display + DM Sans)
