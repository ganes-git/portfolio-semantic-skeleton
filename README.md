# portfolio-semantic-skeleton

> **Note:** This project was developed as a task/project assigned during a Web Development Internship.

## 🔍 Project Overview
This repository contains a personal developer portfolio designed to show semantic HTML5 layout and accessibility best practices. It comprises home, about, projects, and contact pages, styled with clean vanilla CSS and supported by simple JavaScript for dynamic page updates and form feedback.

## 🎯 Learning Objectives
- HTML5 semantic structure
- Web accessibility (ARIA, WCAG)
- SEO best practices

## 📁 File Structure
```text
portfolio-semantic-skeleton/
├── .gitignore
├── README.md
├── index.html
├── about.html
├── projects.html
├── contact.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## 🚀 Live Demo
🔗 **Live Site:** [https://ganes-git.github.io/portfolio-semantic-skeleton/](https://ganes-git.github.io/portfolio-semantic-skeleton/)

## 🛠️ How to Run Locally
To run this project locally, spin up a simple HTTP server using Python or similar:
1. Open your terminal in the project directory.
2. Run the following command:
   ```bash
   python -m http.server 8080
   ```
3. Open your browser and navigate to `http://localhost:8080`.

Alternatively, use the VS Code **Live Server** extension to launch a local development server with automatic page reloading.

## ♿ Accessibility Notes
- **Semantic Anchors**: Pages are structured around native landmark tags like `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, and `<footer>` for screen readers.
- **Skip Navigation Link**: Includes a CSS-hidden skip link (`.skip-link`) at the very top of each page body to allow keyboard users to skip the header navigation and jump directly to `#main-content`.
- **Keyboard Friendliness**: Focus styles (`:focus`) are enhanced with a thick border ring outline and offset, ensuring fully visible focus traversal when navigating using the Tab key.
- **Form Controls**: Every input in the contact form is associated with a specific `<label>` using matching `id` and `for` attributes. An `aria-live` region communicates feedback on submission states to assistive technologies.
