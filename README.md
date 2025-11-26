# To-Don't List

A productivity app with a twist - instead of tracking things you need to do, it helps you keep track of things you **shouldn't** do. Perfect for breaking bad habits, avoiding procrastination traps, or just having a laugh at your own expense.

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
│   │   └── ToDoDontList.tsx    # Main list component (placeholder)
│   ├── App.tsx                 # Main app component
│   ├── App.css                 # App-specific styles
│   ├── main.tsx                # App entry point
│   └── index.css               # Global styles
├── public/                     # Static assets
├── .editorconfig               # Editor configuration
├── .eslintrc.cjs               # ESLint configuration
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

## 🚧 Current Phase

This project is now in **Phase 3**. Currently implemented:

- ✅ Vite + React + TypeScript setup
- ✅ ESLint + Prettier configuration
- ✅ Basic component structure
- ✅ Responsive design
- ✅ Full CRUD functionality for to-don't items (Phase 2)
  - Add new to-don't items with title and description
  - Toggle completion status with checkbox
  - Delete items
- ✅ Local storage persistence (Phase 3)
  - Automatic save to localStorage on every change
  - Automatic hydration from localStorage on app load
  - Graceful error handling for corrupted data
  - Fallback to empty list if localStorage unavailable
  - Cross-tab synchronization support

### Features

#### Add To-Don'ts
Create new items with a title (required) and optional description to track things you shouldn't do.

#### Toggle Completion
Mark items as complete/incomplete using checkboxes. Completed items get a strikethrough effect and green border.

#### Delete Items
Remove items from your list permanently with the delete button.

#### Persistent Storage
All changes are automatically saved to your browser's localStorage and survive page refreshes. The app handles edge cases gracefully:
- Corrupted data recovery
- localStorage unavailable scenarios
- JSON parsing errors

### Upcoming Phases

- **Phase 4**: Categories and tagging system
- **Phase 5**: Analytics and insights
- **Phase 6**: Data export and sharing

## 🧰 Tech Stack

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: CSS with custom properties
- **Code Quality**: ESLint + Prettier
- **Development**: Hot Module Replacement (HMR)
- **State Management**: React Hooks (useState, useEffect)
- **Persistence**: Browser localStorage with custom hook

## 🧪 Testing

Manual testing notes and checklist are available in [TESTING.md](TESTING.md). This includes:
- CRUD operations testing
- Persistence verification
- Error handling scenarios
- Cross-browser compatibility checks
- localStorage corruption recovery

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