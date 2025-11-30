# M-PESA Messages App

A React-based web application that simulates M-PESA payment confirmation messages in a Google Messages-style interface.

## Features

- **Messages List**: Shows M-PESA and other service messages
- **Message Detail**: Full message view with authentic M-PESA content
- **Authentic Design**: Matches Google Messages dark theme
- **Mobile-First**: Optimized for phone screens

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will open at `http://localhost:5174`

### Build

```bash
npm run build
```

## Project Structure

```
src/
  ├── screens/
  │   ├── MessagesList.jsx     # Messages list screen
  │   ├── MessagesList.css
  │   ├── MessageDetail.jsx    # Individual message view
  │   └── MessageDetail.css
  ├── App.jsx
  ├── App.css
  ├── main.jsx
  └── index.css
```

## Technologies

- React 18
- React Router
- Vite
- CSS3

## License

MIT