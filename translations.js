/**
 * Tamil and English translations for the Horoscope application
 * 
 * @author Subha Gopalakrishnan
 * @license MIT
 */

const translations = {
    ta: {
        appTitle: 'ஜாதக கணிப்பு',
        inputTitle: 'பிறப்பு விவரங்கள்',
        labelDate: 'பிறந்த தேதி',
        labelTime: 'பிறந்த நேரம்',
        labelPlace: 'பிறந்த இடம்',
        labelLat: 'அட்சரேகை',
        labelLong: 'தீர்க்கரேகை',
        labelTz: 'நேர மண்டலம்',
        btnGenerate: 'ஜாதகம் உருவாக்கு',
        basicInfoTitle: 'அடிப்படை விவரங்கள்',
        rasiTitle: 'ராசி சக்கரம்',
        rasiSubtitle: '(சந்திரன் அடிப்படையில்)',
        lagnamTitle: 'லக்னம் சக்கரம்',
        lagnamSubtitle: '(உதய ராசி அடிப்படையில்)',
        planetsTitle: 'கிரக நிலைகள்',
        dasaTitle: 'விம்சோத்தரி தசா',
        currentDasaTitle: 'தற்போதைய தசா',
        allDasaTitle: '100 ஆண்டுகளுக்கான தசா காலம்',
        footerText: 'ஜோதிடம் என்பது வழிகாட்டுதல் மட்டுமே',
        
        // Labels for info
        birthDate: 'பிறந்த தேதி',
        birthTime: 'பிறந்த நேரம்',
        birthPlace: 'பிறந்த இடம்',
        rasi: 'ராசி',
        lagnam: 'லக்னம்',
        nakshatra: 'நட்சத்திரம்',
        tithi: 'திதி',
        yoga: 'யோகம்',
        karana: 'கரணம்',
        
        // Table headers
        thPlanet: 'கிரகம்',
        thRasi: 'ராசி',
        thDegree: 'பாகை',
        thNakshatra: 'நட்சத்திரம்',
        thPada: 'பாதம்',
        thLord: 'அதிபதி',
        
        // Dasa levels
        mahadasa: 'மகா தசா',
        antardasa: 'புக்தி',
        pratyantardasa: 'அந்தரம்',
        
        // Planets
        planets: {
            sun: 'சூரியன்',
            moon: 'சந்திரன்',
            mars: 'செவ்வாய்',
            mercury: 'புதன்',
            jupiter: 'குரு',
            venus: 'சுக்கிரன்',
            saturn: 'சனி',
            rahu: 'ராகு',
            ketu: 'கேது',
            asc: 'லக்னம்'
        },
        
        // Rasis (Zodiac signs)
        rasis: {
            aries: 'மேஷம்',
            taurus: 'ரிஷபம்',
            gemini: 'மிதுனம்',
            cancer: 'கடகம்',
            leo: 'சிம்மம்',
            virgo: 'கன்னி',
            libra: 'துலாம்',
            scorpio: 'விருச்சிகம்',
            sagittarius: 'தனுசு',
            capricorn: 'மகரம்',
            aquarius: 'கும்பம்',
            pisces: 'மீனம்'
        },
        
        // Short Rasi names for chart
        rasiShort: ['மே', 'ரி', 'மி', 'க', 'சி', 'க', 'து', 'வி', 'த', 'ம', 'கு', 'மீ'],
        
        // Nakshatras
        nakshatras: [
            'அஸ்வினி', 'பரணி', 'கிருத்திகை', 'ரோகிணி', 'மிருகசீரிஷம்', 'திருவாதிரை',
            'புனர்பூசம்', 'பூசம்', 'ஆயில்யம்', 'மகம்', 'பூரம்', 'உத்திரம்',
            'ஹஸ்தம்', 'சித்திரை', 'சுவாதி', 'விசாகம்', 'அனுஷம்', 'கேட்டை',
            'மூலம்', 'பூராடம்', 'உத்திராடம்', 'திருவோணம்', 'அவிட்டம்', 'சதயம்',
            'பூரட்டாதி', 'உத்திரட்டாதி', 'ரேவதி'
        ],
        
        // Day names
        days: ['ஞாயிறு', 'திங்கள்', 'செவ்வாய்', 'புதன்', 'வியாழன்', 'வெள்ளி', 'சனி'],
        
        // Month names
        months: ['ஜனவரி', 'பிப்ரவரி', 'மார்ச்', 'ஏப்ரல்', 'மே', 'ஜூன்', 
                 'ஜூலை', 'ஆகஸ்ட்', 'செப்டம்பர்', 'அக்டோபர்', 'நவம்பர்', 'டிசம்பர்']
    },
    
    en: {
        appTitle: 'Vedic Horoscope',
        inputTitle: 'Birth Details',
        labelDate: 'Date of Birth',
        labelTime: 'Time of Birth',
        labelPlace: 'Place of Birth',
        labelLat: 'Latitude',
        labelLong: 'Longitude',
        labelTz: 'Timezone',
        btnGenerate: 'Generate Horoscope',
        basicInfoTitle: 'Basic Information',
        rasiTitle: 'Rasi Chart',
        rasiSubtitle: '(Moon Sign Based)',
        lagnamTitle: 'Lagna Chart',
        lagnamSubtitle: '(Ascendant Based)',
        planetsTitle: 'Planetary Positions',
        dasaTitle: 'Vimshottari Dasa',
        currentDasaTitle: 'Current Dasa',
        allDasaTitle: 'Dasa Periods for 100 Years',
        footerText: 'Astrology is for guidance only',
        
        // Labels for info
        birthDate: 'Date of Birth',
        birthTime: 'Time of Birth',
        birthPlace: 'Place of Birth',
        rasi: 'Rasi (Moon Sign)',
        lagnam: 'Lagna (Ascendant)',
        nakshatra: 'Nakshatra (Star)',
        tithi: 'Tithi',
        yoga: 'Yoga',
        karana: 'Karana',
        
        // Table headers
        thPlanet: 'Planet',
        thRasi: 'Rasi',
        thDegree: 'Degree',
        thNakshatra: 'Nakshatra',
        thPada: 'Pada',
        thLord: 'Lord',
        
        // Dasa levels
        mahadasa: 'Mahadasa',
        antardasa: 'Antardasa',
        pratyantardasa: 'Pratyantardasa',
        
        // Planets
        planets: {
            sun: 'Sun',
            moon: 'Moon',
            mars: 'Mars',
            mercury: 'Mercury',
            jupiter: 'Jupiter',
            venus: 'Venus',
            saturn: 'Saturn',
            rahu: 'Rahu',
            ketu: 'Ketu',
            asc: 'Asc'
        },
        
        // Rasis (Zodiac signs)
        rasis: {
            aries: 'Aries',
            taurus: 'Taurus',
            gemini: 'Gemini',
            cancer: 'Cancer',
            leo: 'Leo',
            virgo: 'Virgo',
            libra: 'Libra',
            scorpio: 'Scorpio',
            sagittarius: 'Sagittarius',
            capricorn: 'Capricorn',
            aquarius: 'Aquarius',
            pisces: 'Pisces'
        },
        
        // Short Rasi names for chart
        rasiShort: ['Ar', 'Ta', 'Ge', 'Ca', 'Le', 'Vi', 'Li', 'Sc', 'Sg', 'Cp', 'Aq', 'Pi'],
        
        // Nakshatras
        nakshatras: [
            'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra',
            'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni',
            'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
            'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishtha', 'Shatabhisha',
            'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'
        ],
        
        // Day names
        days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        
        // Month names
        months: ['January', 'February', 'March', 'April', 'May', 'June', 
                 'July', 'August', 'September', 'October', 'November', 'December']
    }
};

// Planet abbreviations for chart display
const planetAbbr = {
    ta: { sun: 'சூ', moon: 'ச', mars: 'செ', mercury: 'பு', jupiter: 'கு', venus: 'சு', saturn: 'ச', rahu: 'ரா', ketu: 'கே', asc: 'ல' },
    en: { sun: 'Su', moon: 'Mo', mars: 'Ma', mercury: 'Me', jupiter: 'Ju', venus: 'Ve', saturn: 'Sa', rahu: 'Ra', ketu: 'Ke', asc: 'As' }
};

// Rasi data with lords
const rasiData = [
    { name: 'aries', lord: 'mars', element: 'fire', quality: 'movable' },
    { name: 'taurus', lord: 'venus', element: 'earth', quality: 'fixed' },
    { name: 'gemini', lord: 'mercury', element: 'air', quality: 'dual' },
    { name: 'cancer', lord: 'moon', element: 'water', quality: 'movable' },
    { name: 'leo', lord: 'sun', element: 'fire', quality: 'fixed' },
    { name: 'virgo', lord: 'mercury', element: 'earth', quality: 'dual' },
    { name: 'libra', lord: 'venus', element: 'air', quality: 'movable' },
    { name: 'scorpio', lord: 'mars', element: 'water', quality: 'fixed' },
    { name: 'sagittarius', lord: 'jupiter', element: 'fire', quality: 'dual' },
    { name: 'capricorn', lord: 'saturn', element: 'earth', quality: 'movable' },
    { name: 'aquarius', lord: 'saturn', element: 'air', quality: 'fixed' },
    { name: 'pisces', lord: 'jupiter', element: 'water', quality: 'dual' }
];

// Nakshatra data with lords (for Vimshottari Dasa)
const nakshatraData = [
    { lord: 'ketu', pada: [1, 2, 3, 4] },      // Ashwini
    { lord: 'venus', pada: [1, 2, 3, 4] },     // Bharani
    { lord: 'sun', pada: [1, 2, 3, 4] },       // Krittika
    { lord: 'moon', pada: [1, 2, 3, 4] },      // Rohini
    { lord: 'mars', pada: [1, 2, 3, 4] },      // Mrigashira
    { lord: 'rahu', pada: [1, 2, 3, 4] },      // Ardra
    { lord: 'jupiter', pada: [1, 2, 3, 4] },   // Punarvasu
    { lord: 'saturn', pada: [1, 2, 3, 4] },    // Pushya
    { lord: 'mercury', pada: [1, 2, 3, 4] },   // Ashlesha
    { lord: 'ketu', pada: [1, 2, 3, 4] },      // Magha
    { lord: 'venus', pada: [1, 2, 3, 4] },     // Purva Phalguni
    { lord: 'sun', pada: [1, 2, 3, 4] },       // Uttara Phalguni
    { lord: 'moon', pada: [1, 2, 3, 4] },      // Hasta
    { lord: 'mars', pada: [1, 2, 3, 4] },      // Chitra
    { lord: 'rahu', pada: [1, 2, 3, 4] },      // Swati
    { lord: 'jupiter', pada: [1, 2, 3, 4] },   // Vishakha
    { lord: 'saturn', pada: [1, 2, 3, 4] },    // Anuradha
    { lord: 'mercury', pada: [1, 2, 3, 4] },   // Jyeshtha
    { lord: 'ketu', pada: [1, 2, 3, 4] },      // Mula
    { lord: 'venus', pada: [1, 2, 3, 4] },     // Purva Ashadha
    { lord: 'sun', pada: [1, 2, 3, 4] },       // Uttara Ashadha
    { lord: 'moon', pada: [1, 2, 3, 4] },      // Shravana
    { lord: 'mars', pada: [1, 2, 3, 4] },      // Dhanishtha
    { lord: 'rahu', pada: [1, 2, 3, 4] },      // Shatabhisha
    { lord: 'jupiter', pada: [1, 2, 3, 4] },   // Purva Bhadrapada
    { lord: 'saturn', pada: [1, 2, 3, 4] },    // Uttara Bhadrapada
    { lord: 'mercury', pada: [1, 2, 3, 4] }    // Revati
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { translations, planetAbbr, rasiData, nakshatraData };
}

