/**
 * Vedic Astrology Calculations
 * Calculates planetary positions using astronomical algorithms
 * Uses Lahiri Ayanamsa for sidereal calculations
 * 
 * @author Subha Gopalakrishnan
 * @license MIT
 */

const AstroCalc = {
    // Ayanamsa calculation (Lahiri)
    getAyanamsa(jd) {
        // Lahiri Ayanamsa calculation
        const t = (jd - 2451545.0) / 36525.0;
        const omega = 125.04452 - 1934.136261 * t;
        const L = 280.4665 + 36000.7698 * t;
        const Lp = 218.3165 + 481267.8813 * t;
        
        // Mean ayanamsa
        let ayanamsa = 23.85 + 0.0137 * (jd - 2451545.0) / 365.25;
        
        // Nutation correction
        const nutation = -17.20 * Math.sin(omega * Math.PI / 180) - 1.32 * Math.sin(2 * L * Math.PI / 180);
        ayanamsa += nutation / 3600;
        
        return ayanamsa;
    },

    // Convert calendar date to Julian Day
    dateToJD(year, month, day, hour = 0) {
        if (month <= 2) {
            year -= 1;
            month += 12;
        }
        
        const A = Math.floor(year / 100);
        const B = 2 - A + Math.floor(A / 4);
        
        const jd = Math.floor(365.25 * (year + 4716)) +
                   Math.floor(30.6001 * (month + 1)) +
                   day + hour / 24 + B - 1524.5;
        
        return jd;
    },

    // Convert Julian Day to calendar date
    jdToDate(jd) {
        const Z = Math.floor(jd + 0.5);
        const F = jd + 0.5 - Z;
        
        let A = Z;
        if (Z >= 2299161) {
            const alpha = Math.floor((Z - 1867216.25) / 36524.25);
            A = Z + 1 + alpha - Math.floor(alpha / 4);
        }
        
        const B = A + 1524;
        const C = Math.floor((B - 122.1) / 365.25);
        const D = Math.floor(365.25 * C);
        const E = Math.floor((B - D) / 30.6001);
        
        const day = B - D - Math.floor(30.6001 * E) + F;
        const month = E < 14 ? E - 1 : E - 13;
        const year = month > 2 ? C - 4716 : C - 4715;
        
        return { year, month, day: Math.floor(day) };
    },

    // Calculate Sun's longitude
    getSunLongitude(jd) {
        const T = (jd - 2451545.0) / 36525.0;
        
        // Mean longitude
        let L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
        L0 = this.normalize360(L0);
        
        // Mean anomaly
        let M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
        M = this.normalize360(M);
        const Mrad = M * Math.PI / 180;
        
        // Equation of center
        const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Mrad) +
                  (0.019993 - 0.000101 * T) * Math.sin(2 * Mrad) +
                  0.000289 * Math.sin(3 * Mrad);
        
        // True longitude
        let sunLong = L0 + C;
        sunLong = this.normalize360(sunLong);
        
        return sunLong;
    },

    // Calculate Moon's longitude
    getMoonLongitude(jd) {
        const T = (jd - 2451545.0) / 36525.0;
        
        // Mean longitude of Moon
        let Lp = 218.3164477 + 481267.88123421 * T - 0.0015786 * T * T;
        Lp = this.normalize360(Lp);
        
        // Mean elongation of Moon
        let D = 297.8501921 + 445267.1114034 * T - 0.0018819 * T * T;
        D = this.normalize360(D);
        
        // Mean anomaly of Sun
        let M = 357.5291092 + 35999.0502909 * T - 0.0001536 * T * T;
        M = this.normalize360(M);
        
        // Mean anomaly of Moon
        let Mp = 134.9633964 + 477198.8675055 * T + 0.0087414 * T * T;
        Mp = this.normalize360(Mp);
        
        // Moon's argument of latitude
        let F = 93.2720950 + 483202.0175233 * T - 0.0036539 * T * T;
        F = this.normalize360(F);
        
        // Convert to radians
        const Drad = D * Math.PI / 180;
        const Mrad = M * Math.PI / 180;
        const Mprad = Mp * Math.PI / 180;
        const Frad = F * Math.PI / 180;
        
        // Longitude correction (simplified)
        let dL = 6288774 * Math.sin(Mprad)
               + 1274027 * Math.sin(2 * Drad - Mprad)
               + 658314 * Math.sin(2 * Drad)
               + 213618 * Math.sin(2 * Mprad)
               - 185116 * Math.sin(Mrad)
               - 114332 * Math.sin(2 * Frad);
        
        let moonLong = Lp + dL / 1000000;
        moonLong = this.normalize360(moonLong);
        
        return moonLong;
    },

    // Calculate Mars longitude (simplified)
    getMarsLongitude(jd) {
        const T = (jd - 2451545.0) / 36525.0;
        let L = 355.433275 + 19140.2993313 * T;
        L = this.normalize360(L);
        return L;
    },

    // Calculate Mercury longitude (simplified)
    getMercuryLongitude(jd) {
        const T = (jd - 2451545.0) / 36525.0;
        let L = 252.250906 + 149472.6746358 * T;
        L = this.normalize360(L);
        return L;
    },

    // Calculate Jupiter longitude (simplified)
    getJupiterLongitude(jd) {
        const T = (jd - 2451545.0) / 36525.0;
        let L = 34.351484 + 3034.9056746 * T;
        L = this.normalize360(L);
        return L;
    },

    // Calculate Venus longitude (simplified)
    getVenusLongitude(jd) {
        const T = (jd - 2451545.0) / 36525.0;
        let L = 181.979801 + 58517.8156760 * T;
        L = this.normalize360(L);
        return L;
    },

    // Calculate Saturn longitude (simplified)
    getSaturnLongitude(jd) {
        const T = (jd - 2451545.0) / 36525.0;
        let L = 50.077471 + 1222.1137943 * T;
        L = this.normalize360(L);
        return L;
    },

    // Calculate Rahu (Mean North Node)
    getRahuLongitude(jd) {
        const T = (jd - 2451545.0) / 36525.0;
        let omega = 125.04452 - 1934.136261 * T;
        omega = this.normalize360(omega);
        return omega;
    },

    // Calculate Ketu (Mean South Node)
    getKetuLongitude(jd) {
        let ketu = this.getRahuLongitude(jd) + 180;
        return this.normalize360(ketu);
    },

    // Calculate Ascendant (Lagna)
    getAscendant(jd, latitude, longitude, timezone) {
        // Calculate Local Sidereal Time
        const T = (jd - 2451545.0) / 36525.0;
        
        // Greenwich Mean Sidereal Time
        let gmst = 280.46061837 + 360.98564736629 * (jd - 2451545.0) + 
                   0.000387933 * T * T - T * T * T / 38710000;
        gmst = this.normalize360(gmst);
        
        // Local Sidereal Time
        let lst = gmst + longitude;
        lst = this.normalize360(lst);
        
        // Calculate Ascendant
        const lstRad = lst * Math.PI / 180;
        const latRad = latitude * Math.PI / 180;
        const e = 23.4397; // Obliquity of ecliptic
        const eRad = e * Math.PI / 180;
        
        let asc = Math.atan2(
            Math.cos(lstRad),
            -(Math.sin(lstRad) * Math.cos(eRad) + Math.tan(latRad) * Math.sin(eRad))
        ) * 180 / Math.PI;
        
        asc = this.normalize360(asc);
        
        return asc;
    },

    // Get all planetary positions
    getAllPlanetPositions(jd, latitude, longitude, timezone) {
        const ayanamsa = this.getAyanamsa(jd);
        
        const tropical = {
            sun: this.getSunLongitude(jd),
            moon: this.getMoonLongitude(jd),
            mars: this.getMarsLongitude(jd),
            mercury: this.getMercuryLongitude(jd),
            jupiter: this.getJupiterLongitude(jd),
            venus: this.getVenusLongitude(jd),
            saturn: this.getSaturnLongitude(jd),
            rahu: this.getRahuLongitude(jd),
            ketu: this.getKetuLongitude(jd),
            asc: this.getAscendant(jd, latitude, longitude, timezone)
        };
        
        // Convert to sidereal (subtract ayanamsa)
        const sidereal = {};
        for (const planet in tropical) {
            sidereal[planet] = this.normalize360(tropical[planet] - ayanamsa);
        }
        
        return sidereal;
    },

    // Get Rasi (zodiac sign) from longitude
    getRasi(longitude) {
        return Math.floor(longitude / 30);
    },

    // Get degree within Rasi
    getDegreeInRasi(longitude) {
        return longitude % 30;
    },

    // Get Nakshatra from longitude
    getNakshatra(longitude) {
        const nakshatraIndex = Math.floor(longitude / (360 / 27));
        const pada = Math.floor((longitude % (360 / 27)) / (360 / 108)) + 1;
        return { index: nakshatraIndex, pada };
    },

    // Get detailed planet info
    getPlanetDetails(longitude, planetKey) {
        const rasiIndex = this.getRasi(longitude);
        const degreeInRasi = this.getDegreeInRasi(longitude);
        const nakshatra = this.getNakshatra(longitude);
        
        return {
            longitude: longitude,
            rasi: rasiIndex,
            degree: degreeInRasi,
            degreeDisplay: `${Math.floor(degreeInRasi)}°${Math.floor((degreeInRasi % 1) * 60)}'`,
            nakshatra: nakshatra.index,
            pada: nakshatra.pada,
            lord: rasiData[rasiIndex].lord
        };
    },

    // Get complete horoscope data
    calculateHoroscope(date, time, latitude, longitude, timezone) {
        // Parse date and time
        const [year, month, day] = date.split('-').map(Number);
        const [hours, minutes] = time.split(':').map(Number);
        
        // Convert to decimal hours and adjust for timezone
        const decimalHours = hours + minutes / 60 - timezone;
        
        // Calculate Julian Day
        const jd = this.dateToJD(year, month, day, decimalHours);
        
        // Get all planet positions
        const positions = this.getAllPlanetPositions(jd, latitude, longitude, timezone);
        
        // Get detailed info for each planet
        const planets = {};
        for (const planet in positions) {
            planets[planet] = this.getPlanetDetails(positions[planet], planet);
        }
        
        // Determine Rasi (based on Moon) and Lagna
        const moonRasi = planets.moon.rasi;
        const lagnaRasi = planets.asc.rasi;
        
        // Get Moon's Nakshatra for Dasa calculation
        const moonNakshatra = planets.moon.nakshatra;
        const moonPada = planets.moon.pada;
        
        return {
            jd,
            ayanamsa: this.getAyanamsa(jd),
            planets,
            moonRasi,
            lagnaRasi,
            moonNakshatra,
            moonPada,
            birthDate: { year, month, day },
            birthTime: { hours, minutes }
        };
    },

    // Normalize angle to 0-360
    normalize360(angle) {
        while (angle < 0) angle += 360;
        while (angle >= 360) angle -= 360;
        return angle;
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AstroCalc;
}

