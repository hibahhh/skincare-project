# Blossom Skin — Full-stack Skincare Project (Assignment-ready)

## Overview
This is a simple full-stack skincare storefront created as a professional-looking assignment submission. It includes:
- `skincare-backend/` — Node.js + Express backend with middleware and JWT auth.
- `skincare-frontend/` — Static frontend (HTML/CSS/JS) that consumes backend API.
- A pink, aesthetic theme and product images pulled from public image hosts (Unsplash).

## Features
- Middleware: CORS, express.json(), morgan logging, JWT-based auth middleware.
- Public API endpoint: GET /api/products
- Auth endpoints: POST /api/auth/login and protected GET /api/profile
- Clean README files for both frontend and backend and instructions to run locally.
- Ready-to-push repository structure (run `git init` and push to your GitHub).

## How to prepare for GitHub
1. Unzip the project.
2. Decide whether you want one repo or two (`project-frontend`, `project-backend`). The folder structure is already split for that.
3. Example push commands (replace URL with your GitHub repo):
   ```bash
   git init
   git add .
   git commit -m "Initial commit — Blossom Skin fullstack project"
   git branch -M main
   git remote add origin https://github.com/yourusername/your-repo-name.git
   git push -u origin main
   ```

## What I changed / included for you
- Full backend with middleware.
- Frontend that looks professional (pink theme).
- README files that match assignment requirements (project description, packages, how to run).
- Environment sample file for the backend.

## Notes
- Replace `YourSectionName` in the frontend footer and README with your actual section/group.
- If you want me to customize product copy, images, or to add deployment instructions (Vercel/Render), tell me your GitHub username and I can adjust the README remote URL accordingly.

