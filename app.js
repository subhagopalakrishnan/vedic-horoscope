/**
 * Main Application - Vedic Horoscope Generator
 * Handles UI, chart rendering, and user interactions
 * 
 * @author Subha Gopalakrishnan
 * @license MIT
 */

// Global state
let currentLang = 'ta';
let horoscopeData = null;

// DOM Elements
const elements = {
    form: document.getElementById('birth-form'),
    birthDate: document.getElementById('birth-date'),
    birthTime: document.getElementById('birth-time'),
    birthPlace: document.getElementById('birth-place'),
    latitude: document.getElementById('latitude'),
    longitude: document.getElementById('longitude'),
    timezone: document.getElementById('timezone'),
    resultsSection: document.getElementById('results-section'),
    rasiChart: document.getElementById('rasi-chart'),
    lagnamChart: document.getElementById('lagnam-chart'),
    basicInfo: document.getElementById('basic-info'),
    planetTable: document.getElementById('planet-table'),
    currentDasa: document.getElementById('current-dasa'),
    dasaTimeline: document.getElementById('dasa-timeline')
};

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initializeLanguageToggle();
    initializeForm();
    setDefaultValues();
});

// Set default values for testing
function setDefaultValues() {
    const today = new Date();
    elements.birthDate.value = '1985-06-15';
    elements.birthTime.value = '05:30';
    elements.latitude.value = '13.0827';
    elements.longitude.value = '80.2707';
}

// Language Toggle
function initializeLanguageToggle() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const lang = e.target.dataset.lang;
            setLanguage(lang);
        });
    });
}

function setLanguage(lang) {
    currentLang = lang;
    
    // Update button states
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    
    // Update all translatable elements
    const t = translations[lang];
    
    document.getElementById('app-title').textContent = t.appTitle;
    document.getElementById('input-title').textContent = t.inputTitle;
    document.getElementById('label-date').textContent = t.labelDate;
    document.getElementById('label-time').textContent = t.labelTime;
    document.getElementById('label-place').textContent = t.labelPlace;
    document.getElementById('label-lat').textContent = t.labelLat;
    document.getElementById('label-long').textContent = t.labelLong;
    document.getElementById('label-tz').textContent = t.labelTz;
    document.getElementById('btn-generate').textContent = t.btnGenerate;
    document.getElementById('basic-info-title').textContent = t.basicInfoTitle;
    document.getElementById('rasi-title').textContent = t.rasiTitle;
    document.getElementById('rasi-subtitle').textContent = t.rasiSubtitle;
    document.getElementById('lagnam-title').textContent = t.lagnamTitle;
    document.getElementById('lagnam-subtitle').textContent = t.lagnamSubtitle;
    document.getElementById('planets-title').textContent = t.planetsTitle;
    document.getElementById('dasa-title').textContent = t.dasaTitle;
    document.getElementById('current-dasa-title').textContent = t.currentDasaTitle;
    document.getElementById('all-dasa-title').textContent = t.allDasaTitle;
    document.getElementById('footer-text').textContent = t.footerText;
    
    // Re-render results if available
    if (horoscopeData) {
        renderResults(horoscopeData);
    }
}

// Form Handling
function initializeForm() {
    elements.form.addEventListener('submit', handleFormSubmit);
    
    // Place autocomplete (simplified - just update coordinates for known cities)
    elements.birthPlace.addEventListener('change', handlePlaceChange);
}

function handlePlaceChange(e) {
    const place = e.target.value.toLowerCase();
    
    // Common Indian cities coordinates
    const cities = {
        'chennai': { lat: 13.0827, lng: 80.2707, tz: 5.5 },
        'mumbai': { lat: 19.0760, lng: 72.8777, tz: 5.5 },
        'delhi': { lat: 28.6139, lng: 77.2090, tz: 5.5 },
        'kolkata': { lat: 22.5726, lng: 88.3639, tz: 5.5 },
        'bangalore': { lat: 12.9716, lng: 77.5946, tz: 5.5 },
        'bengaluru': { lat: 12.9716, lng: 77.5946, tz: 5.5 },
        'hyderabad': { lat: 17.3850, lng: 78.4867, tz: 5.5 },
        'coimbatore': { lat: 11.0168, lng: 76.9558, tz: 5.5 },
        'madurai': { lat: 9.9252, lng: 78.1198, tz: 5.5 },
        'trichy': { lat: 10.7905, lng: 78.7047, tz: 5.5 },
        'tiruchirappalli': { lat: 10.7905, lng: 78.7047, tz: 5.5 },
        'kanchipuram': { lat: 12.8185, lng: 79.6947, tz: 5.5 },
        'thanjavur': { lat: 10.7870, lng: 79.1378, tz: 5.5 },
        'kumbakonam': { lat: 10.9617, lng: 79.3881, tz: 5.5 },
        'tirunelveli': { lat: 8.7139, lng: 77.7567, tz: 5.5 },
        'new york': { lat: 40.7128, lng: -74.0060, tz: -5 },
        'london': { lat: 51.5074, lng: -0.1278, tz: 0 },
        'singapore': { lat: 1.3521, lng: 103.8198, tz: 8 }
    };
    
    for (const city in cities) {
        if (place.includes(city)) {
            elements.latitude.value = cities[city].lat;
            elements.longitude.value = cities[city].lng;
            elements.timezone.value = cities[city].tz;
            break;
        }
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const birthDate = elements.birthDate.value;
    const birthTime = elements.birthTime.value;
    const latitude = parseFloat(elements.latitude.value) || 13.0827;
    const longitude = parseFloat(elements.longitude.value) || 80.2707;
    const timezone = parseFloat(elements.timezone.value) || 5.5;
    const birthPlace = elements.birthPlace.value || 'Chennai, India';
    
    // Calculate horoscope
    horoscopeData = AstroCalc.calculateHoroscope(birthDate, birthTime, latitude, longitude, timezone);
    horoscopeData.birthPlace = birthPlace;
    horoscopeData.timezone = timezone;
    
    // Calculate Dasa
    const moonLongitude = horoscopeData.planets.moon.longitude;
    const dasaData = DasaCalc.getCompleteData(birthDate, moonLongitude);
    horoscopeData.dasaData = dasaData;
    
    // Show results
    renderResults(horoscopeData);
    elements.resultsSection.classList.remove('hidden');
    
    // Scroll to results
    elements.resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Render all results
function renderResults(data) {
    renderBasicInfo(data);
    renderChart(elements.rasiChart, data, 'rasi');
    renderChart(elements.lagnamChart, data, 'lagna');
    renderPlanetTable(data);
    renderCurrentDasa(data.dasaData);
    renderDasaTimeline(data.dasaData);
}

// Render basic information
function renderBasicInfo(data) {
    const t = translations[currentLang];
    const planets = t.planets;
    const rasis = Object.values(t.rasis);
    
    const moonRasiName = rasis[data.moonRasi];
    const lagnaRasiName = rasis[data.lagnaRasi];
    const nakshatraName = t.nakshatras[data.moonNakshatra];
    
    const { year, month, day } = data.birthDate;
    const { hours, minutes } = data.birthTime;
    
    elements.basicInfo.innerHTML = `
        <div class="info-item">
            <div class="info-label">${t.birthDate}</div>
            <div class="info-value">${day}/${month}/${year}</div>
        </div>
        <div class="info-item">
            <div class="info-label">${t.birthTime}</div>
            <div class="info-value">${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}</div>
        </div>
        <div class="info-item">
            <div class="info-label">${t.birthPlace}</div>
            <div class="info-value">${data.birthPlace}</div>
        </div>
        <div class="info-item">
            <div class="info-label">${t.rasi}</div>
            <div class="info-value">${moonRasiName}</div>
        </div>
        <div class="info-item">
            <div class="info-label">${t.lagnam}</div>
            <div class="info-value">${lagnaRasiName}</div>
        </div>
        <div class="info-item">
            <div class="info-label">${t.nakshatra}</div>
            <div class="info-value">${nakshatraName} - ${currentLang === 'ta' ? 'பாதம்' : 'Pada'} ${data.moonPada}</div>
        </div>
    `;
}

// Render South Indian style chart
function renderChart(container, data, chartType) {
    const t = translations[currentLang];
    const rasiNames = t.rasiShort;
    const planets = data.planets;
    
    // Determine the reference point (Rasi = Moon sign, Lagna = Ascendant)
    const referenceRasi = chartType === 'rasi' ? data.moonRasi : data.lagnaRasi;
    
    // South Indian chart layout - Fixed positions for Rasis
    // The layout is a 4x4 grid where the center 2x2 is empty
    // Rasis are in fixed positions (Pisces at top-left corner of top row)
    
    // Fixed position mapping for South Indian chart
    // Position index to Rasi index (0 = Aries, 1 = Taurus, etc.)
    // Layout:
    //  Pi  Ar  Ta  Ge
    //  Aq  --  --  Ca
    //  Cp  --  --  Le
    //  Sg  Sc  Li  Vi
    
    const positionToRasi = [
        11, 0, 1, 2,    // Row 0: Pisces, Aries, Taurus, Gemini
        10, -1, -1, 3,  // Row 1: Aquarius, center, center, Cancer
        9, -1, -1, 4,   // Row 2: Capricorn, center, center, Leo
        8, 7, 6, 5      // Row 3: Sagittarius, Scorpio, Libra, Virgo
    ];
    
    // Group planets by rasi
    const planetsByRasi = {};
    for (let i = 0; i < 12; i++) {
        planetsByRasi[i] = [];
    }
    
    for (const [planetKey, planetData] of Object.entries(planets)) {
        planetsByRasi[planetData.rasi].push(planetKey);
    }
    
    // Build the chart HTML
    let chartHTML = '';
    
    for (let pos = 0; pos < 16; pos++) {
        const rasiIndex = positionToRasi[pos];
        
        if (rasiIndex === -1) {
            // Center cells - will be combined
            if (pos === 5) {
                // First center cell - add the center content
                chartHTML += `
                    <div class="chart-center-content">
                        <div class="chart-center-title">${chartType === 'rasi' ? t.rasiTitle : t.lagnamTitle}</div>
                        <div class="chart-center-rasi">${Object.values(t.rasis)[referenceRasi]}</div>
                    </div>
                `;
            }
            continue;
        }
        
        const rasiName = rasiNames[rasiIndex];
        const planetsInRasi = planetsByRasi[rasiIndex];
        
        // Check if this is the reference rasi (highlighted)
        const isReference = rasiIndex === referenceRasi;
        
        // Build planet badges
        let planetBadges = '';
        for (const planet of planetsInRasi) {
            const abbr = planetAbbr[currentLang][planet];
            planetBadges += `<span class="planet-badge planet-${planet}">${abbr}</span>`;
        }
        
        chartHTML += `
            <div class="chart-cell ${isReference ? 'reference-rasi' : ''}">
                <span class="rasi-name">${rasiName}</span>
                <div class="planet-list">${planetBadges}</div>
            </div>
        `;
    }
    
    container.innerHTML = chartHTML;
}

// Render planet table
function renderPlanetTable(data) {
    const t = translations[currentLang];
    const planetNames = t.planets;
    const rasiNames = Object.values(t.rasis);
    const nakshatraNames = t.nakshatras;
    
    const planetOrder = ['sun', 'moon', 'mars', 'mercury', 'jupiter', 'venus', 'saturn', 'rahu', 'ketu', 'asc'];
    
    let tableHTML = `
        <table>
            <thead>
                <tr>
                    <th>${t.thPlanet}</th>
                    <th>${t.thRasi}</th>
                    <th>${t.thDegree}</th>
                    <th>${t.thNakshatra}</th>
                    <th>${t.thPada}</th>
                    <th>${t.thLord}</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    for (const planetKey of planetOrder) {
        const planet = data.planets[planetKey];
        const planetName = planetNames[planetKey];
        const rasiName = rasiNames[planet.rasi];
        const nakshatraName = nakshatraNames[planet.nakshatra];
        const lordName = planetNames[planet.lord];
        
        tableHTML += `
            <tr>
                <td>
                    <div class="planet-name">
                        <span class="planet-symbol planet-${planetKey}">${planetAbbr[currentLang][planetKey]}</span>
                        ${planetName}
                    </div>
                </td>
                <td>${rasiName}</td>
                <td>${planet.degreeDisplay}</td>
                <td>${nakshatraName}</td>
                <td>${planet.pada}</td>
                <td>${lordName}</td>
            </tr>
        `;
    }
    
    tableHTML += '</tbody></table>';
    elements.planetTable.innerHTML = tableHTML;
}

// Render current Dasa
function renderCurrentDasa(dasaData) {
    const t = translations[currentLang];
    const planetNames = t.planets;
    const current = dasaData.currentDasa;
    
    if (!current) {
        elements.currentDasa.innerHTML = '<p>Unable to calculate current dasa</p>';
        return;
    }
    
    const mahadasaName = planetNames[current.mahadasa];
    const antardasaName = planetNames[current.antardasa];
    
    elements.currentDasa.innerHTML = `
        <div class="current-dasa-display">
            <div class="dasa-level">
                <span class="dasa-level-label">${t.mahadasa}</span>
                <span class="dasa-level-value" style="border-left: 4px solid ${DasaCalc.getPlanetColor(current.mahadasa)}">${mahadasaName}</span>
            </div>
            <span class="dasa-arrow">→</span>
            <div class="dasa-level">
                <span class="dasa-level-label">${t.antardasa}</span>
                <span class="dasa-level-value" style="border-left: 4px solid ${DasaCalc.getPlanetColor(current.antardasa)}">${antardasaName}</span>
            </div>
        </div>
        <div class="dasa-dates">
            ${t.mahadasa}: ${formatDate(current.mahadasaStart)} - ${formatDate(current.mahadasaEnd)}<br>
            ${t.antardasa}: ${formatDate(current.antardasaStart)} - ${formatDate(current.antardasaEnd)}
        </div>
    `;
}

// Render Dasa timeline
function renderDasaTimeline(dasaData) {
    const t = translations[currentLang];
    const planetNames = t.planets;
    const mahadasas = dasaData.mahadasas;
    const now = new Date();
    
    let timelineHTML = '';
    
    for (const dasa of mahadasas) {
        const isCurrent = now >= dasa.startDate && now < dasa.endDate;
        const isPast = now >= dasa.endDate;
        const planetName = planetNames[dasa.planet];
        const color = DasaCalc.getPlanetColor(dasa.planet);
        
        // Calculate progress percentage
        let progress = 0;
        if (isPast) {
            progress = 100;
        } else if (isCurrent) {
            const total = dasa.endDate - dasa.startDate;
            const elapsed = now - dasa.startDate;
            progress = (elapsed / total) * 100;
        }
        
        timelineHTML += `
            <div class="dasa-period ${isCurrent ? 'current' : ''} ${isPast ? 'past' : ''} expandable" data-planet="${dasa.planet}">
                <div class="dasa-planet-name" style="color: ${color}">${planetName}</div>
                <div class="dasa-bar-container">
                    <div class="dasa-bar" style="width: ${progress}%; background: ${color}"></div>
                </div>
                <div class="dasa-dates-range">
                    ${formatDate(dasa.startDate)} - ${formatDate(dasa.endDate)}
                </div>
                <span class="expand-icon">▼</span>
            </div>
            <div class="bukti-list" id="bukti-${dasa.planet}">
                ${renderBuktiList(dasa.antardasas, now)}
            </div>
        `;
    }
    
    elements.dasaTimeline.innerHTML = timelineHTML;
    
    // Add click handlers for expansion
    document.querySelectorAll('.dasa-period.expandable').forEach(period => {
        period.addEventListener('click', () => {
            const planet = period.dataset.planet;
            const buktiList = document.getElementById(`bukti-${planet}`);
            period.classList.toggle('expanded');
            buktiList.classList.toggle('show');
        });
    });
}

// Render Bukti (Antardasa) list
function renderBuktiList(antardasas, now) {
    const t = translations[currentLang];
    const planetNames = t.planets;
    
    let html = '';
    
    for (const antardasa of antardasas) {
        const isCurrent = now >= antardasa.startDate && now < antardasa.endDate;
        const planetName = planetNames[antardasa.planet];
        const color = DasaCalc.getPlanetColor(antardasa.planet);
        
        html += `
            <div class="bukti-item ${isCurrent ? 'current' : ''}">
                <span style="color: ${color}">${planetName}</span>
                <span></span>
                <span class="dasa-dates-range">
                    ${formatDate(antardasa.startDate)} - ${formatDate(antardasa.endDate)}
                </span>
            </div>
        `;
    }
    
    return html;
}

// Format date helper
function formatDate(date) {
    if (!(date instanceof Date)) {
        date = new Date(date);
    }
    
    const options = { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    };
    
    return date.toLocaleDateString(currentLang === 'ta' ? 'ta-IN' : 'en-IN', options);
}

// Initialize with Tamil language
setLanguage('ta');

