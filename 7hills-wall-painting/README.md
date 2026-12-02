# 7Hills Wall Painting Machine Website — Professional Version

## Included
- React + Vite public business website with responsive mobile navigation
- Product/machine catalogue and public image gallery
- Contact/enquiry form stored in MongoDB
- WhatsApp floating contact button
- Admin login using JWT
- Protected admin dashboard
- Add, edit and delete machine records with image uploads
- View and delete customer enquiries

## Requirements
- Node.js 20+
- MongoDB local service or MongoDB Atlas

## 1. Backend setup
```bash
cd backend
npm install
```
Copy `.env.example` to `.env`, then set:
- `MONGO_URI`
- `JWT_SECRET` (use a long random secret)
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD` (use a strong password), or `ADMIN_PASSWORD_HASH`
- `FRONTEND_ORIGIN` (comma-separated allowed frontend origins)
- `PORT` (optional locally; Render sets this automatically)

Start:
```bash
npm run dev
```
API runs at http://localhost:5000

## 2. Frontend setup
Open a second terminal:
```bash
cd frontend
npm install
```
Optionally copy `.env.example` to `.env` and set:
- `VITE_API_URL=http://localhost:5000`
- `VITE_WHATSAPP_NUMBER=91XXXXXXXXXX` (country code + number, digits only)

Start:
```bash
npm run dev
```
Website: http://localhost:5173

## 3. Admin login
Open http://localhost:5173/login and use the `ADMIN_EMAIL` and `ADMIN_PASSWORD` values from backend `.env`.

## 4. Add your business images and details
- Add your primary machine photo to `frontend/public/wall-machine.jpg`.
- Use Admin Dashboard → Machines to add machine products and upload photos.
- Replace placeholder email/phone in `frontend/src/components/Contact.jsx`.
- Set your WhatsApp number in `frontend/.env`.

## 5. Deploy the backend to Render
The repository includes a `render.yaml` Blueprint. In Render, create a Blueprint from this repository and provide these environment variables when prompted:
- `MONGO_URI`
- `JWT_SECRET`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD` (or `ADMIN_PASSWORD_HASH`)
- `FRONTEND_ORIGIN` (the deployed frontend's origin, for example `https://your-site.example`)

For an existing Render Web Service, set its Root Directory to `7hills-wall-painting/backend`, Build Command to `npm install`, and Start Command to `npm start`. Do not use `npm run dev` as the build command; it starts the development watcher without installing dependencies. Add `VITE_API_URL=https://<your-render-service>.onrender.com` to the frontend's build environment and redeploy the frontend so it calls this backend.

Render's local filesystem is ephemeral, so uploaded machine images can be lost when the service restarts or redeploys. Use a Render persistent disk mounted at `backend/uploads` or external object storage if those uploads must persist.

## Security / production checklist
- Change the example admin password and JWT secret before running.
- Do not commit `.env` files.
- Use HTTPS and a production MongoDB connection.
- Configure `FRONTEND_ORIGIN` to your deployed frontend domain.
- Add rate limiting, password reset, backups and deployment environment secrets before public production use.
- Uploaded images are stored in `backend/uploads`; persist this directory or use cloud object storage when deploying.
