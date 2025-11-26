# To-Don't List

A beautifully designed productivity app with a twist - instead of tracking things you need to do, it helps you keep track of things you **shouldn't** do. Perfect for breaking bad habits, avoiding procrastination traps, or just having a laugh at your own expense.

## ✨ Features

- **🎨 Professional Design**: Modern, responsive UI with smooth animations and transitions
- **🌙 Dark/Light Theme**: Automatic theme detection with manual override support
- **📱 Mobile-First**: Fully responsive design that works beautifully on all devices
- **♿ Accessible**: WCAG-compliant with proper focus states and keyboard navigation
- **⚡ Interactive**: Add, toggle, and delete to-don't items with instant visual feedback
- **🎯 Visual Progress**: See your avoided habits with strikethrough text and color-coded indicators

## 🚀 Quick Start

### Prerequisites

Make sure you have the following installed on your system:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn** as your package manager

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd to-dont-list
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
   Navigate to `http://localhost:5173` to see the app in action.

## 🛠️ Available Scripts

- `npm run dev` - Starts the Vite development server with hot reload
- `npm run build` - Builds the app for production
- `npm run preview` - Previews the production build locally
- `npm run lint` - Runs ESLint to check for code issues
- `npm run lint:fix` - Automatically fixes linting issues
- `npm run format` - Formats code using Prettier
- `npm run format:check` - Checks if code is properly formatted

## 📁 Project Structure

```
to-dont-list/
├── src/
│   ├── components/
│   │   ├── Header.tsx          # App header with title and tagline
│   │   └── ToDoDontList.tsx    # Main interactive list component
│   ├── App.tsx                 # Main app component
│   ├── App.css                 # Comprehensive design system and styles
│   ├── main.tsx                # App entry point
│   └── index.css               # Global reset and base styles
├── public/                     # Static assets
├── .editorconfig               # Editor configuration
├── eslint.config.js            # ESLint configuration
├── .prettierrc                 # Prettier configuration
├── package.json                # Project metadata and scripts
├── tsconfig.json               # TypeScript configuration
└── vite.config.ts              # Vite build configuration
```

## 🎯 The To-Don't Concept

Traditional to-do lists help you track tasks you need to complete. The **to-don't list** takes a reverse psychology approach by helping you:

- **Track bad habits** you want to break
- **Identify procrastination patterns** to avoid
- **Document productivity killers** that derail your focus
- **Create accountability** for self-improvement goals

Think of it as a "not-to-do list" or an anti-todo list that helps you become more productive by knowing what **not** to do.

## 🎨 Design System

The app features a comprehensive design system built with CSS custom properties:

### Color Palette
- **Primary**: Orange accent for key actions and branding
- **Success**: Green for completed/avoided items
- **Danger**: Red for delete actions and warnings
- **Neutral**: Grays for text, surfaces, and borders

### Typography
- **Primary Font**: Inter (system-ui fallback)
- **Scale**: Responsive typography from xs to 5xl
- **Weights**: Normal, medium, semibold, bold

### Spacing & Layout
- **8-point Grid System**: Consistent spacing throughout
- **Max-width Container**: 900px on desktop for optimal readability
- **Mobile-first**: Responsive breakpoints at 768px and 480px

### Interactive Elements
- **Smooth Transitions**: 150-300ms animations for all interactions
- **Hover States**: Clear visual feedback on all interactive elements
- **Focus Indicators**: High-contrast focus outlines for accessibility
- **Touch Targets**: Minimum 44px touch targets for mobile usability

## 🚧 Current Phase

This is **Phase 4** of the project. Currently implemented:

- ✅ Vite + React + TypeScript setup
- ✅ ESLint + Prettier configuration
- ✅ Full CRUD functionality for to-don't items
- ✅ Comprehensive design system with CSS custom properties
- ✅ Responsive mobile-first layout
- ✅ Dark/light theme support with automatic detection
- ✅ Smooth animations and micro-interactions
- ✅ Accessibility features (focus states, contrast, reduced motion)
- ✅ Professional UI with hover/focus states
- ✅ Visual feedback for avoided items (strikethrough, accent colors)

### Technical Features
- **State Management**: React hooks for local state
- **Component Architecture**: Modular, reusable components
- **CSS Architecture**: Design system with custom properties
- **Responsive Design**: Mobile-first with progressive enhancement
- **Accessibility**: WCAG compliance with semantic HTML and ARIA support

## 🧰 Tech Stack

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: CSS with custom properties and design system
- **Code Quality**: ESLint + Prettier
- **Development**: Hot Module Replacement (HMR)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run linting and formatting (`npm run lint:fix && npm run format`)
5. Commit your changes (`git commit -m 'Add some amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Remember**: The goal is to help you be more productive by knowing what **not** to do. Sometimes the best way to move forward is to know what to avoid!