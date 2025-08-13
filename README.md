2ee917005350f709ac4a180df66389424225f436# E-Commerce Store

A modern, responsive e-commerce website built with React, TypeScript, and Tailwind CSS. Features a clean, contemporary design with full product management capabilities and user interface.

![E-Commerce Store](https://img.shields.io/badge/React-19.1.1-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.11-38B2AC?logo=tailwind-css)
![Vite](https://img.shields.io/badge/Vite-7.1.2-646CFF?logo=vite)

*Demo Recording*: Check out the demo recording in ⁠ src/assets/demo/demo_recording.mov ⁠ to see the application in action, showcasing all features including product browsing, search, filtering, and the interactive image gallery.

## Features

### Core Requirements (All Implemented)
•⁠  ⁠✅ *Product Listing Page* - Display products with title, price, category, and image
•⁠  ⁠✅ *Single Product Detail Page* - Comprehensive product view with image gallery
•⁠  ⁠✅ *Filter by Category* - Real-time category filtering
•⁠  ⁠✅ *Search by Title* - Instant product search functionality
•⁠  ⁠✅ *User List Page* - Bonus feature with user management
•⁠  ⁠✅ *Pagination* - Optional feature for both products and users

### 🎨 Modern Design Features
•⁠  ⁠*Glassmorphism Header* - Semi-transparent header with backdrop blur
•⁠  ⁠*Gradient Branding* - Beautiful blue-to-purple gradient logo
•⁠  ⁠*Interactive Image Gallery* - Clickable thumbnails with visual feedback
•⁠  ⁠*Responsive Design* - Optimized for all screen sizes
•⁠  ⁠*Smooth Animations* - Elegant transitions and hover effects
•⁠  ⁠*Modern UI Elements* - Rounded corners, subtle shadows, and clean typography

### 🔧 Technical Features
•⁠  ⁠*TypeScript* - Full type safety and better development experience
•⁠  ⁠*React 19* - Latest React features and performance optimizations
•⁠  ⁠*Tailwind CSS* - Utility-first CSS framework for rapid development
•⁠  ⁠*Vite* - Fast build tool and development server
•⁠  ⁠*Error Handling* - Comprehensive error states and retry functionality
•⁠  ⁠*Loading States* - Skeleton loaders and loading indicators

## Getting Started

### Prerequisites
•⁠  ⁠Node.js (version 16 or higher)
•⁠  ⁠npm or yarn

### Installation

1.⁠ ⁠*Clone the repository*
   ⁠ bash
   git clone <repository-url>
   cd ecomm-ass
    ⁠

2.⁠ ⁠*Install dependencies*
   ⁠ bash
   npm install
    ⁠

3.⁠ ⁠*Start the development server*
   ⁠ bash
   npm run dev
    ⁠

4.⁠ ⁠*Open your browser*
   Navigate to ⁠ http://localhost:5173 ⁠

### Available Scripts

•⁠  ⁠⁠ npm run dev ⁠ - Start development server
•⁠  ⁠⁠ npm run build ⁠ - Build for production
•⁠  ⁠⁠ npm run preview ⁠ - Preview production build
•⁠  ⁠⁠ npm run lint ⁠ - Run ESLint

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Modern consolidated header
│   ├── ProductGrid.tsx # Product listing grid
│   ├── ProductCard.tsx # Individual product card
│   ├── ProductDetail.tsx # Product detail page with image gallery
│   ├── UserList.tsx    # User management page
│   ├── UserCard.tsx    # Individual user card
│   └── Pagination.tsx  # Reusable pagination component
├── services/           # API services
│   └── api.ts         # External API integration
├── types/             # TypeScript type definitions
│   └── index.ts       # Product, Category, User interfaces
├── assets/            # Static assets
│   └── demo/          # Demo recordings and screenshots
│       └── demo_recording.mov # Application demo video
├── App.tsx            # Main application component
└── main.tsx           # Application entry point