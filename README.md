# 🍕 Domino's Pizza Clone

A full-stack pizza ordering web application inspired by the Domino's Pizza website. This project is developed as a learning and academic project using React, Vite, Node.js, and Supabase.

## 📌 Project Overview

The Domino's Pizza Clone provides a simple and user-friendly interface where customers can explore pizza varieties, view the menu, add products to their cart, and place orders.

The project aims to demonstrate frontend development, backend integration, database management, and user authentication.

## 🚀 Technologies Used

### Frontend
- React.js
- Vite
- HTML5
- CSS3
- JavaScript
- React Router DOM

### Backend
- Node.js
- Express.js

### Database and Authentication
- Supabase

### Development Tools
- Visual Studio Code
- Git and GitHub
- npm

## ✨ Main Features

- Home page with pizza highlights
- Pizza menu with different categories
- Pizza cards with images, descriptions, and prices
- User registration and login
- Shopping cart
- Quantity management
- Checkout page
- Order history
- Responsive user interface
- Database integration using Supabase

*Note: Features are being developed and tested as part of the project.*

## 📁 Project Structure

```text
Dominos/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── database/
│   ├── schema.sql
│   ├── seed.sql
│   └── policies.sql
│
├── public/
│   └── images/
│
├── src/
│   ├── components/
│   ├── Context/
│   ├── pages/
│   ├── Services/
│   ├── Styles/
│   ├── App.jsx
│   ├── main.jsx
│   └── supabase.js
│
├── index.html
├── vite.config.js
├── package.json
├── package-lock.json
├── .env
├── .env.example
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project Folder

```bash
cd Dominos
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

Open the local URL displayed in your terminal. Usually:

```text
http://localhost:5173/
```

## 🔐 Supabase Configuration

This project uses Supabase for database and authentication integration.

1. Create a project in Supabase.
2. Obtain your project URL and API key.
3. Add the required environment variables to your `.env` file.
4. Configure the Supabase client in `src/supabase.js`.

Example frontend environment variables:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_key
```

Use the exact variable names expected by your Supabase configuration. Never expose your Supabase service role key in frontend code or commit secret keys to GitHub.

## 🎯 Project Objectives

- Develop a responsive pizza ordering website.
- Understand React components and routing.
- Implement user authentication.
- Learn shopping cart management.
- Integrate a backend and database.
- Understand full-stack web development.

## 🔮 Future Enhancements

- Online payment integration
- Live order tracking
- Pizza customization
- Special offers and discount coupons
- Improved mobile responsiveness
- Admin dashboard for managing products and orders

## 👩‍💻 Developed By

**Project Name:** Domino's Pizza Clone

**Project Type:** Full-Stack Web Development Project

**Purpose:** Academic / Capstone Project

## 📄 Disclaimer

This is an independent educational project created for learning and demonstration purposes. It is not affiliated with, sponsored by, or officially connected to Domino's Pizza or its trademarks.
