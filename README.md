# M-PESA SIM Toolkit

A React-based web application that replicates the M-PESA SIM Toolkit interface.

## Features

- **SIM Applications Screen**: Entry point showing Safaricom services
- **M-PESA Main Menu**: Full menu with all M-PESA service options
- **Authentic Design**: Matches the original dark-themed interface
- **Responsive**: Mobile-first design optimized for phone screens

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Build

```bash
npm run build
```

## Project Structure

```
src/
  ├── components/
  │   ├── Logo.jsx          # SIM card with gears logo
  │   └── Logo.css
  ├── screens/
  │   ├── SimApplications.jsx  # Entry screen
  │   ├── SimApplications.css
  │   ├── MpesaMenu.jsx        # Main M-PESA menu
  │   └── MpesaMenu.css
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

