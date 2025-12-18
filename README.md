# ஜாதக கணிப்பு | Vedic Horoscope Generator

A beautiful, responsive Vedic astrology application that generates traditional Tamil Brahmin style horoscope charts with Rasi, Lagnam, and complete Vimshottari Dasa calculations.

![Vedic Horoscope](https://img.shields.io/badge/Astrology-Vedic-orange)
![Language](https://img.shields.io/badge/Languages-Tamil%20%7C%20English-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 🌙 Horoscope Charts
- **Rasi Chart (ராசி சக்கரம்)** - South Indian style chart based on Moon sign
- **Lagnam Chart (லக்னம் சக்கரம்)** - South Indian style chart based on Ascendant
- Traditional Tamil Brahmin format with fixed zodiac positions

### 🪐 Planetary Positions
- All 9 Navagrahas (Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu, Ketu)
- Ascendant (Lagna) calculation
- Nakshatra with Pada
- Degree positions in each Rasi
- Rasi lords

### 📅 Vimshottari Dasa
- Complete 120-year Dasa cycle calculation
- Current Mahadasa and Antardasa (Bhukti) display
- Interactive timeline with expandable periods
- Visual progress indicators

### 🌐 Bilingual Support
- **தமிழ் (Tamil)** - Full Tamil interface with traditional names
- **English** - Complete English translations

## 🚀 Live Demo

🌐 **https://vedic-horoscope.vercel.app**

## 🛠️ Technology

- Pure HTML, CSS, and JavaScript
- No external dependencies
- Lahiri Ayanamsa for sidereal calculations
- Responsive design for all devices

## 📖 How to Use

1. Enter your **Date of Birth**
2. Enter your **Time of Birth**
3. Enter your **Place of Birth** (auto-fills coordinates for major cities)
4. Adjust **Latitude/Longitude** if needed
5. Select your **Timezone**
6. Click **"ஜாதகம் உருவாக்கு"** (Generate Horoscope)

## 🏃 Run Locally

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/vedic-horoscope.git

# Navigate to directory
cd vedic-horoscope

# Start a local server
python3 -m http.server 8080

# Open in browser
open http://localhost:8080
```

## 📁 Project Structure

```
vedic-horoscope/
├── index.html        # Main HTML structure
├── styles.css        # Dark theme with saffron/gold accents
├── translations.js   # Tamil & English translations
├── astro-calc.js     # Planetary position calculations
├── dasa-calc.js      # Vimshottari Dasa calculations
├── app.js            # Main application logic
└── README.md         # Documentation
```

## 🔮 Astrological Notes

- Uses **Lahiri Ayanamsa** (Chitrapaksha) for sidereal calculations
- **South Indian Chart Format** - Zodiac signs are in fixed positions
- **Vimshottari Dasa** - 120-year cycle based on Moon's Nakshatra at birth

## ⚠️ Disclaimer

This application is for **educational and entertainment purposes only**. Astrological predictions should not be used as a substitute for professional advice. The calculations are approximations and may vary from professional software.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

- Traditional Vedic astrology principles
- Tamil Brahmin astrological traditions
- Open source community

---

**Author:** Subha Gopalakrishnan

Made with ❤️ for the Vedic astrology community

