# 💱 Currency Converter Web App

A modern, responsive currency converter application built with React and Vite. Convert between 150+ currencies with real-time exchange rates.

![Currency Converter](https://images.pexels.com/photos/11502885/pexels-photo-11502885.jpeg?auto=compress&cs=tinysrgb&w=800)

## ✨ Features

- **Real-time Exchange Rates** - Fetches live currency data from a reliable API
- **150+ Currencies** - Support for all major world currencies
- **Swap Functionality** - Quickly swap between source and target currencies
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI** - Beautiful glassmorphism design with backdrop blur effects
- **Input Validation** - Handles edge cases gracefully

## 🚀 Demo

Convert currencies instantly! Enter an amount, select your currencies, and click convert.

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | UI Library |
| **Vite 7** | Build Tool & Dev Server |
| **Tailwind CSS 4** | Styling Framework |
| **JavaScript (ES6+)** | Programming Language |

## 📁 Project Structure

```
06currencyConvertor/
├── public/              # Static assets
├── src/
│   ├── assets/          # Images and media
│   ├── components/      # React components
│   │   ├── InputBox.jsx # Reusable input component
│   │   └── index.js     # Component exports
│   ├── hooks/
│   │   └── useCurrencyInfo.js  # Custom hook for API
│   ├── App.jsx          # Main application
│   ├── App.css          # App styles
│   ├── index.css        # Global styles
│   └── main.jsx         # Entry point
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
└── README.md            # Documentation
```

## 🏁 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/kamlakantit12412038-design/Currency-Convertor-web-app.git
   cd Currency-Convertor-web-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## 🎯 How It Works

### Custom Hook: `useCurrencyInfo`

The app uses a custom React hook to fetch real-time currency exchange rates:

```javascript
function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
      .then((res) => res.json())
      .then((res) => setData(res[currency]));
  }, [currency]);

  return data;
}
```

### InputBox Component

A reusable component for currency input with:
- Amount input field (number type)
- Currency dropdown selector
- Disabled state support for display-only mode

## 🌐 API Reference

This project uses the [Currency API by Fawaz Ahmed](https://github.com/fawazahmed0/currency-api):

```
https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/{currency}.json
```

**Features:**
- Free to use
- No API key required
- Daily updates
- 150+ currencies supported

## 🎨 UI Features

- **Glassmorphism Design** - Semi-transparent cards with backdrop blur
- **Gradient Background** - Beautiful nature-themed background
- **Responsive Layout** - Adapts to all screen sizes
- **Smooth Transitions** - Polished user experience

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Kamlakant Pathak**

- GitHub: [@kamlakantit12412038-design](https://github.com/kamlakantit12412038-design)

---

⭐ Star this repo if you find it helpful!
