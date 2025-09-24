# 🍽️ FoodApp - Modern Food Management System

A beautiful, modern food application inspired by Raycast's UI design. Built with React, Redux Toolkit, and featuring complete authentication and CRUD functionality.

## ✨ Features

### 🔐 Authentication System
- **User Registration**: Sign up with name, email, address, and phone number
- **User Login**: Secure login with email and password validation
- **Form Validation**: Comprehensive client-side validation for all fields
- **Persistent Sessions**: Automatic login state preservation across browser sessions
- **Secure Logout**: Clean session management

### 📝 Food Management (Full CRUD)
- **Create**: Add new food items with details and emoji selection
- **Read**: Browse all food items in an elegant grid layout
- **Update**: Edit existing food items with pre-filled forms
- **Delete**: Remove food items with confirmation dialogs

### 🎨 Modern UI/UX
- **Raycast-Inspired Design**: Dark theme with professional color scheme
- **Responsive Layout**: Works perfectly on mobile, tablet, and desktop
- **Smooth Animations**: Subtle transitions and hover effects
- **Intuitive Navigation**: Clean header with contextual actions
- **Loading States**: Visual feedback for all user actions

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd Food-App
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to see the app in action!

## 🏗️ Project Structure

```
Food-App/
├── src/
│   ├── components/          # React components
│   │   ├── AuthModal.jsx    # Login/Signup modal
│   │   ├── FoodCard.jsx     # Individual food item card
│   │   ├── FoodGrid.jsx     # Food items grid layout
│   │   ├── FoodModal.jsx    # Add/Edit food modal
│   │   └── Header.jsx       # Navigation header
│   ├── pages/               # Page components (future use)
│   ├── store/               # Redux store and slices
│   │   ├── authSlice.js     # Authentication state management
│   │   ├── foodSlice.js     # Food items state management
│   │   └── index.js         # Store configuration
│   ├── styles/              # CSS stylesheets
│   │   └── globals.css      # Global styles and design system
│   ├── utils/               # Utility functions
│   │   └── auth.js          # Authentication helpers and validation
│   ├── App.jsx              # Main application component
│   └── main.jsx             # Application entry point
├── public/                  # Static assets
├── TODO.md                  # Project progress and feature tracking
└── README.md               # This file
```

## 🛠️ Tech Stack

- **⚛️ React 18**: Modern React with hooks and functional components
- **⚡ Vite**: Lightning-fast build tool and development server
- **🗃️ Redux Toolkit**: Efficient state management with modern Redux patterns
- **🎨 CSS3**: Custom properties and modern CSS features
- **🎯 Lucide React**: Beautiful, customizable icons
- **💾 LocalStorage**: Client-side data persistence (for demo purposes)

## 📚 Usage Guide

### Getting Started
1. **First Visit**: Click "Sign Up" to create an account
2. **Fill Details**: Provide name, email, address, and phone number
3. **Login**: Use your credentials to sign in

### Managing Food Items
1. **Add Food**: Click the "Add Food" button in the header
2. **Fill Form**: Enter name, description, price, category
3. **Choose Emoji**: Select a food emoji from the picker
4. **Edit/Delete**: Use the three-dot menu on any food card

### Navigation
- **Header**: Contains logo, user info, and primary actions
- **Food Grid**: Displays all food items in a responsive grid
- **Modals**: Overlay forms for authentication and food management

## 🎯 Key Features Demonstrated

### State Management with Redux Toolkit
```javascript
// Example: Adding a food item
dispatch(addFoodItem({
  name: 'Pizza Margherita',
  description: 'Classic Italian pizza',
  price: 12.99,
  category: 'Pizza',
  image: '🍕'
}))
```

### Form Validation
- Email format validation
- Phone number format checking
- Required field validation
- Password strength requirements
- Real-time error feedback

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Adaptive navigation
- Touch-friendly interactions

## 🌈 Design System

### Color Palette (Raycast-inspired)
```css
--color-primary: #ff6363      /* Coral red */
--color-secondary: #4fd1c7    /* Teal */
--color-background: #1a1a1a   /* Dark gray */
--color-surface: #2a2a2a      /* Lighter gray */
--color-text: #ffffff         /* White */
```

### Typography
- Font: System fonts (-apple-system, Segoe UI, etc.)
- Sizes: Responsive typography scale
- Weights: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

## 🧪 Demo Data

The app comes pre-loaded with sample food items:
- 🍕 Margherita Pizza - $12.99
- 🍔 Chicken Burger - $8.99
- 🥗 Caesar Salad - $7.99
- 🍰 Chocolate Cake - $5.99

## 🔄 Development Workflow

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Code Style
- Modern ES6+ JavaScript
- Functional components with hooks
- Consistent naming conventions
- Clean component architecture

## 🚦 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)  
- ✅ Safari (latest)
- ✅ Edge (latest)

## 📈 Performance

- ⚡ Fast startup with Vite
- 🚀 Hot module replacement (HMR)
- 📦 Optimized production builds
- 🎯 Code splitting ready

## 🔐 Security Notes

**For Demo Purposes Only**: This application uses localStorage for data persistence. In a production environment, you would implement:
- Secure backend API
- Database storage
- JWT authentication
- Password hashing
- HTTPS encryption

## 🤝 Contributing

This is a demo project, but feel free to:
1. Fork the repository
2. Create feature branches
3. Add improvements
4. Submit pull requests

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🎉 Acknowledgments

- Design inspiration from [Raycast](https://raycast.com)
- Icons by [Lucide](https://lucide.dev)
- Built with [Vite](https://vitejs.dev) and [React](https://reactjs.org)

---

**Built with ❤️ for modern food management**+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
