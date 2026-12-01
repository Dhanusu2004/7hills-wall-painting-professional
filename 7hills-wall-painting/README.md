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
- Node.js 18+
- MongoDB local service or MongoDB Atlas

## 1. Backend setup
```bash
cd backend
npm install
```
Copy `.env.example` to `.env`, then update:
- `MONGO_URI`
- `JWT_SECRET` (use a long random secret)
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD` (use a strong password)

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

## Security / production checklist
- Change the example admin password and JWT secret before running.
- Do not commit `.env` files.
- Use HTTPS and a production MongoDB connection.
- Configure `FRONTEND_ORIGIN` to your deployed frontend domain.
- Add rate limiting, password reset, backups and deployment environment secrets before public production use.
- Uploaded images are stored in `backend/uploads`; persist this directory or use cloud object storage when deploying.
