# Trams Assignment

A responsive webpage built from a Figma design using React and Vite.

## Overview

This project implements a modern, interactive webpage based on a Figma design prototype. Built with React and Vite for fast development and optimized production builds.

## Tech Stack

- **React** - UI library for building interactive components
- **Vite** - Next-generation frontend build tool with instant HMR (Hot Module Replacement)
- **Vite React Plugin** - Official Vite plugin for React with [Oxc](https://oxc.rs) or [SWC](https://swc.rs/) support
- **ESLint** - Code linting for maintaining code quality

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Meril06/trams-assignment.git
cd trams-assignment
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server with HMR:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Create an optimized production build:
```bash
npm run build
```

### Preview

Preview the production build locally:
```bash
npm run preview
```

## Project Structure

```
trams-assignment/
├── src/
│   ├── components/     # React components
│   ├── pages/          # Page components
│   ├── styles/         # Stylesheets
│   ├── App.jsx         # Main App component
│   └── main.jsx        # Entry point
├── public/             # Static assets
├── vite.config.js      # Vite configuration
├── package.json        # Project dependencies
└── README.md           # This file
```

## Features

- ✨ Fast development with Vite's HMR
- 🎨 Responsive design from Figma prototype
- 🔍 ESLint configured for code quality
- ⚡ Optimized production builds
- 📱 Mobile-friendly layout

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## ESLint Configuration

The project includes basic ESLint rules. For production applications with TypeScript, consider enabling type-aware lint rules. See the [ESLint configuration guide](https://github.com/vitejs/vite/tree/main/packages/create-vite) for more details.

## React Compiler

The React Compiler is not enabled by default due to its impact on development and build performance. To enable it, refer to the [React Compiler Installation guide](https://react.dev/learn/react-compiler/installation).

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the MIT License.

---

**Built from Figma Design** - See the design specifications in the project documentation or design assets folder.
