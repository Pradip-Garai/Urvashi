# Urvashi Chat Frontend

Beautiful React + Tailwind CSS chat interface for the Urvashi AI companion.

## Features

✨ **Beautiful UI** - Modern gradient design with smooth animations
💕 **Real-time Chat** - Send and receive messages instantly
📱 **Responsive** - Works on desktop, tablet, and mobile
⚡ **Fast** - Built with Vite for lightning-fast development

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000`

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ChatBox.jsx      # Displays chat messages
│   │   └── InputArea.jsx    # Message input form
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Tailwind styles
├── index.html               # HTML template
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
└── package.json             # Dependencies
```

## Dependencies

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls

## API Connection

The frontend connects to the backend API at `http://localhost:5000/urvashi/chat`

Make sure the backend is running before using the chat!

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
