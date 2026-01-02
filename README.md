# React Task - Restaurant App

A modern React.js application for restaurant discovery with phone-based authentication.

## Features

- 📱 Phone number authentication with OTP
- 🍽️ Restaurant listing with beautiful UI
- 🔒 Protected routes with JWT authentication
- 📱 Fully responsive design
- ⚡ Built with Vite for fast development

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## API Endpoints

The application integrates with the following APIs:

1. **Register & Get OTP**: `POST /pwa/user/register`
2. **Login with OTP**: `POST /pwa/user/login`
3. **Fetch Restaurants**: `GET /m/restaurant`

## Testing Credentials

- **Phone Number**: Any 10-digit number 
- **Dial Code**: +91
- **OTP**: 123456

## Project Structure

```
src/
├── components/
│   └── Common/
│       ├── LoadingSpinner.jsx
│       └── ErrorMessage.jsx
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── Login.jsx
│   └── Restaurants.jsx
├── services/
│   └── api.js
├── App.jsx
└── main.jsx
```

## Technologies Used

- React 18
- React Router v6
- Axios
- Vite
- CSS3 with modern animations
- React Icons
