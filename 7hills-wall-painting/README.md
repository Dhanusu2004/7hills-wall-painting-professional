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
Copy `.env.example` to `.env` in `backend` (do not commit `.env`), then set:
- `MONGO_URI`
- `MONGO_DB_NAME` (optional; overrides the database in the URI)
- `JWT_SECRET` (use a long random secret)
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD` (use a strong password), or `ADMIN_PASSWORD_HASH`
- `FRONTEND_ORIGIN` (optional comma-separated allowed frontend origins; production includes the deployed Render frontend by default)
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
Create `frontend/.env` and set:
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

The Blueprint sets `MONGO_DB_NAME=test` and `FRONTEND_ORIGIN` to `https://digital-wall-painting-machine.onrender.com`.

For an existing Render Web Service, set its Root Directory to `7hills-wall-painting/backend`, Build Command to `npm install`, and Start Command to `npm start`. The deployed frontend origin is allowed by default; set `FRONTEND_ORIGIN` only to add or override allowed frontend origins (comma-separated, no paths). Set `MONGO_DB_NAME=test` to explicitly preserve the existing database; it is optional if the URI already names the intended database. If neither the variable nor a URI database path is supplied, MongoDB uses its default `test` database. Do not use `npm run dev` as the build command; it starts the development watcher without installing dependencies.

The Atlas URI previously shared had no database name, so it selected MongoDB's default `test` database. The Blueprint sets `MONGO_DB_NAME=test` to preserve that existing data location. On startup, the backend logs the selected database. The collections are `machines` and `enquiries`; refresh Atlas Data Explorer after submissions. If you want a separate `7hills` database instead, set both `MONGO_DB_NAME=7hills` and the URI database path to `/7hills` in Render; existing `test` data is not moved.

Deploy the frontend as a separate Render Static Site with Root Directory `7hills-wall-painting/frontend`, Build Command `npm install && npm run build`, and Publish Directory `dist`. Set its `VITE_API_URL` build environment variable to `https://digital-wall-painting.onrender.com`, then redeploy the frontend. The frontend build fails if `VITE_API_URL` is missing in production.

Render's local filesystem is ephemeral, so uploaded machine images can be lost when the service restarts or redeploys. Use a Render persistent disk mounted at `backend/uploads` or external object storage if those uploads must persist.

## Security / production checklist
- Change the example admin password and JWT secret before running.
- Do not commit `.env` files.
- Use HTTPS and a production MongoDB connection.
- Configure `FRONTEND_ORIGIN` to your deployed frontend domain.
- Add rate limiting, password reset, backups and deployment environment secrets before public production use.
- Uploaded images are stored in `backend/uploads`; persist this directory or use cloud object storage when deploying.
