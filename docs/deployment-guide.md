# Deployment Guide

## MongoDB Atlas

1. Create a MongoDB Atlas account.
2. Create a new cluster.
3. Create a database user.
4. Allow network access.
5. Copy the connection string.
6. Add the connection string to Render as `MONGO_URI`.

## Render Backend

1. Create a new Web Service.
2. Connect GitHub.
3. Select the `server` folder as root directory.
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `CLIENT_URL`

## Vercel Frontend

1. Import the GitHub repository.
2. Set root directory to `client`.
3. Add environment variable:
   - `VITE_API_URL=https://your-render-backend.onrender.com/api`
4. Deploy.

## Final Checks

- Frontend can register and log in.
- Dashboard can load data.
- Quiz can submit results.
- Browser console has no major errors.
- Website works on phone and laptop.
