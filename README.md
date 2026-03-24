# Gaurav Singh — Developer Portfolio

A modern, fully responsive personal portfolio built with React + Vite, Tailwind CSS, and Framer Motion.

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Add your profile photo
Place your photo at:
```
public/profile.jpg
```
(Supports .jpg, .png, .webp — recommended: 400×400px square, face centered)

### 3. Add your resume PDF
Place it at:
```
public/resume.pdf
```

### 4. (Optional) Add project images
```
public/projects/resume-builder.jpg
public/projects/huffman.jpg
public/projects/landing.jpg
```

### 5. Run the dev server
```bash
npm run dev
```
Open http://localhost:5173

### 6. Build for production
```bash
npm run build
npm run preview
```

---

## 📁 Folder Structure

```
src/
├── components/
│   ├── sections/         # All page sections
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Education.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Certificates.jsx
│   │   ├── Achievements.jsx
│   │   ├── Competitive.jsx
│   │   ├── Training.jsx
│   │   └── Contact.jsx
│   ├── ui/
│   │   └── SectionWrapper.jsx
│   ├── Navbar.jsx
│   └── Footer.jsx
├── data/
│   └── data.json         # ← Edit this to update all content
├── hooks/
│   └── useTheme.js
├── App.jsx
├── main.jsx
└── index.css
public/
├── profile.jpg           ← YOUR PHOTO HERE
├── resume.pdf            ← YOUR RESUME HERE
└── projects/             ← Optional project screenshots
```

---

## ✏️ Customizing Content

All website content lives in **`src/data/data.json`**. Edit this file to update:
- Personal info, bio, social links
- Education details
- Skills and proficiency levels
- Projects (add/remove cards)
- Certificates
- Achievements
- Competitive programming stats

No code changes needed — just edit the JSON!

---

## 🎨 Design Choices

- **Font**: Clash Display (headings) + Cabinet Grotesk (body) + JetBrains Mono (code)
- **Accent**: Red `#FF4433` on dark ink backgrounds
- **Dark/Light**: Toggle in navbar, persists via localStorage
- **Animations**: Framer Motion scroll-triggered reveals, hover lifts, staggered entries

---

## 🌐 Deploying

### Vercel (recommended)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag the `dist/` folder to netlify.com/drop
```
