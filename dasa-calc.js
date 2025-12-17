/**
 * Vimshottari Dasa Calculator
 * Calculates Mahadasa, Antardasa (Bhukti), and Pratyantardasa periods
 * 
 * @author Subha Gopalakrishnan
 * @license MIT
 */

const DasaCalc = {
    // Dasa periods in years (total = 120 years)
    dasaPeriods: {
        ketu: 7,
        venus: 20,
        sun: 6,
        moon: 10,
        mars: 7,
        rahu: 18,
        jupiter: 16,
        saturn: 19,
        mercury: 17
    },

    // Dasa sequence (Vimshottari order)
    dasaSequence: ['ketu', 'venus', 'sun', 'moon', 'mars', 'rahu', 'jupiter', 'saturn', 'mercury'],

    // Nakshatra to Dasa lord mapping
    nakshatraLords: [
        'ketu',      // Ashwini
        'venus',     // Bharani
        'sun',       // Krittika
        'moon',      // Rohini
        'mars',      // Mrigashira
        'rahu',      // Ardra
        'jupiter',   // Punarvasu
        'saturn',    // Pushya
        'mercury',   // Ashlesha
        'ketu',      // Magha
        'venus',     // Purva Phalguni
        'sun',       // Uttara Phalguni
        'moon',      // Hasta
        'mars',      // Chitra
        'rahu',      // Swati
        'jupiter',   // Vishakha
        'saturn',    // Anuradha
        'mercury',   // Jyeshtha
        'ketu',      // Mula
        'venus',     // Purva Ashadha
        'sun',       // Uttara Ashadha
        'moon',      // Shravana
        'mars',      // Dhanishtha
        'rahu',      // Shatabhisha
        'jupiter',   // Purva Bhadrapada
        'saturn',    // Uttara Bhadrapada
        'mercury'    // Revati
    ],

    // Calculate Dasa balance at birth
    calculateDasaBalance(moonLongitude) {
        // Each nakshatra spans 13°20' (13.3333 degrees)
        const nakshatraSpan = 360 / 27;
        
        // Find the nakshatra index
        const nakshatraIndex = Math.floor(moonLongitude / nakshatraSpan);
        
        // Position within the nakshatra (0 to 1)
        const positionInNakshatra = (moonLongitude % nakshatraSpan) / nakshatraSpan;
        
        // Remaining portion of nakshatra
        const remainingPortion = 1 - positionInNakshatra;
        
        // Get the dasa lord for this nakshatra
        const dasaLord = this.nakshatraLords[nakshatraIndex];
        
        // Calculate remaining years in first dasa
        const totalYears = this.dasaPeriods[dasaLord];
        const balanceYears = totalYears * remainingPortion;
        
        return {
            nakshatraIndex,
            dasaLord,
            balanceYears,
            balanceDays: balanceYears * 365.25
        };
    },

    // Get the next dasa lord in sequence
    getNextDasaLord(currentLord) {
        const index = this.dasaSequence.indexOf(currentLord);
        const nextIndex = (index + 1) % this.dasaSequence.length;
        return this.dasaSequence[nextIndex];
    },

    // Calculate all Mahadasas for a given period
    calculateMahadasas(birthDate, moonLongitude, yearsToCalculate = 100) {
        const dasaBalance = this.calculateDasaBalance(moonLongitude);
        const mahadasas = [];
        
        let currentDate = new Date(birthDate);
        let totalYearsElapsed = 0;
        
        // First Mahadasa (with balance)
        let currentLord = dasaBalance.dasaLord;
        let yearsRemaining = dasaBalance.balanceYears;
        
        while (totalYearsElapsed < yearsToCalculate) {
            const startDate = new Date(currentDate);
            const endDate = new Date(currentDate);
            endDate.setTime(endDate.getTime() + yearsRemaining * 365.25 * 24 * 60 * 60 * 1000);
            
            mahadasas.push({
                planet: currentLord,
                startDate: new Date(startDate),
                endDate: new Date(endDate),
                years: yearsRemaining,
                antardasas: this.calculateAntardasas(startDate, endDate, currentLord)
            });
            
            totalYearsElapsed += yearsRemaining;
            currentDate = new Date(endDate);
            currentLord = this.getNextDasaLord(currentLord);
            yearsRemaining = this.dasaPeriods[currentLord];
        }
        
        return mahadasas;
    },

    // Calculate Antardasas (Bhukti) within a Mahadasa
    calculateAntardasas(mahadasaStart, mahadasaEnd, mahadasaLord) {
        const antardasas = [];
        const totalDays = (mahadasaEnd - mahadasaStart) / (24 * 60 * 60 * 1000);
        const mahadasaYears = this.dasaPeriods[mahadasaLord];
        
        // Start with the mahadasa lord's own antardasa
        const lordIndex = this.dasaSequence.indexOf(mahadasaLord);
        let currentDate = new Date(mahadasaStart);
        
        for (let i = 0; i < 9; i++) {
            const antardasaLord = this.dasaSequence[(lordIndex + i) % 9];
            const antardasaYears = this.dasaPeriods[antardasaLord];
            
            // Proportion of antardasa within mahadasa
            const proportion = antardasaYears / 120; // Total cycle is 120 years
            const antardasaDays = totalDays * proportion;
            
            const startDate = new Date(currentDate);
            const endDate = new Date(currentDate);
            endDate.setTime(endDate.getTime() + antardasaDays * 24 * 60 * 60 * 1000);
            
            antardasas.push({
                planet: antardasaLord,
                startDate: new Date(startDate),
                endDate: new Date(endDate),
                days: antardasaDays
            });
            
            currentDate = new Date(endDate);
        }
        
        return antardasas;
    },

    // Find current Dasa period for a given date
    findCurrentDasa(mahadasas, checkDate = new Date()) {
        for (const mahadasa of mahadasas) {
            if (checkDate >= mahadasa.startDate && checkDate < mahadasa.endDate) {
                // Found the current Mahadasa
                for (const antardasa of mahadasa.antardasas) {
                    if (checkDate >= antardasa.startDate && checkDate < antardasa.endDate) {
                        return {
                            mahadasa: mahadasa.planet,
                            mahadasaStart: mahadasa.startDate,
                            mahadasaEnd: mahadasa.endDate,
                            antardasa: antardasa.planet,
                            antardasaStart: antardasa.startDate,
                            antardasaEnd: antardasa.endDate
                        };
                    }
                }
                // If no antardasa match (edge case), return just mahadasa
                return {
                    mahadasa: mahadasa.planet,
                    mahadasaStart: mahadasa.startDate,
                    mahadasaEnd: mahadasa.endDate,
                    antardasa: mahadasa.antardasas[0].planet,
                    antardasaStart: mahadasa.antardasas[0].startDate,
                    antardasaEnd: mahadasa.antardasas[0].endDate
                };
            }
        }
        return null;
    },

    // Format date for display
    formatDate(date, lang = 'en') {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return date.toLocaleDateString(lang === 'ta' ? 'ta-IN' : 'en-IN', options);
    },

    // Get planet color for display
    getPlanetColor(planet) {
        const colors = {
            sun: '#FFA726',
            moon: '#90CAF9',
            mars: '#EF5350',
            mercury: '#66BB6A',
            jupiter: '#FFD54F',
            venus: '#EC407A',
            saturn: '#5C6BC0',
            rahu: '#78909C',
            ketu: '#8D6E63'
        };
        return colors[planet] || '#999';
    },

    // Calculate complete Dasa information
    getCompleteData(birthDateStr, moonLongitude) {
        const birthDate = new Date(birthDateStr);
        const mahadasas = this.calculateMahadasas(birthDate, moonLongitude, 120);
        const currentDasa = this.findCurrentDasa(mahadasas);
        
        return {
            mahadasas,
            currentDasa,
            birthNakshatra: this.calculateDasaBalance(moonLongitude).nakshatraIndex
        };
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DasaCalc;
}

