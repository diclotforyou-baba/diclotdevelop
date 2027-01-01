# Kakuma Media Network — full-stack website

This project includes the public website, a Node.js/Express backend, SQLite database, and an administrator dashboard.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
1. Open a terminal in this folder.
2. Copy `.env.example` to `.env`.
3. Change `JWT_SECRET` and `ADMIN_PASSWORD` in `.env` before exposing the site to the internet.
4. Install packages: `npm install`
5. Start: `npm start`
6. Visit `http://localhost:3000` for the website and `http://localhost:3000/admin.html` for the dashboard.

Default local login (change it in `.env` before deployment):
- Username: `admin`
- Password: `ChangeMe123!`

## What the backend manages
- News and community stories
- Radio programmes and schedules
- Podcasts and interviews, including external audio URLs
- Youth and talent profiles
- Local business features
- Community announcements
- Station identity and live radio stream URL
- Newsletter subscriptions
- Contact form inbox

The admin dashboard lets an administrator create, edit, publish/unpublish and delete content, upload images (up to 5 MB), configure the live stream, read messages and view subscribers. Public sections load published content from the API; the included images and sample content are starter examples and should be replaced with verified station information.

## Deployment notes
Deploy on a Node.js host with persistent disk storage. Keep `data/` and `uploads/` persistent, set strong environment variables, use HTTPS, and configure backups. For multiple server instances or ephemeral hosting, move SQLite and local uploads to managed database/object storage. Configure a real streaming provider URL in Admin → Radio & station. The project does not create or host a radio broadcast stream itself.

## API overview
- `POST /api/auth/login`
- `GET /api/public/content?type=news`
- `GET /api/public/settings`
- `POST /api/public/subscribe`
- `POST /api/public/contact`
- Protected `/api/admin/*` routes for content, settings, messages, subscribers and stats.
