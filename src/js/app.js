// ============================================
// GEOAPIFY API CONFIGURATION
// ============================================
const GEOAPIFY_API_KEY = '07ace061f7d84fcea336d6b48b35bed3';

// ============================================
// GLOBAL VARIABLES
// ============================================
let map;
let currentMarker = null;
let searchTimeout = null;

// ============================================
// MAP INITIALIZATION
// ============================================
/**
 * Initialize the Leaflet map with Geoapify tiles
 */
function initMap() {
    // Create map centered on Vietnam (default location)
    map = L.map('map').setView([21.0285, 105.8542], 13);

    // Add Geoapify tile layer
    L.tileLayer(`https://maps.geoapify.com/v1/tile/osm-bright/{z}/{x}/{y}.png?apiKey=${GEOAPIFY_API_KEY}`, {
        attribution: '&copy; <a href="https://www.geoapify.com/">Geoapify</a> | &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 20,
    }).addTo(map);

    console.log('✅ Map initialized successfully');
}

// ============================================
// GEOCODING FUNCTIONS
// ============================================
/**
 * Search for locations using Geoapify Geocoding API
 * @param {string} query - The search query (address or place name)
 */
async function searchLocation(query) {
    if (!query || query.trim().length < 3) {
        hideSearchResults();
        return;
    }

    try {
        // Call Geoapify Geocoding API
        const response = await fetch(
            `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(query)}&apiKey=${GEOAPIFY_API_KEY}&limit=5`
        );

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.features && data.features.length > 0) {
            displaySearchResults(data.features);
        } else {
            showNoResults();
        }
    } catch (error) {
        console.error('❌ Error searching location:', error);
        alert('Error searching location. Please try again.');
    }
}

/**
 * Display search results in dropdown
 * @param {Array} results - Array of location features from Geoapify
 */
function displaySearchResults(results) {
    const resultsContainer = document.getElementById('searchResults');
    resultsContainer.innerHTML = '';

    results.forEach(result => {
        const resultItem = document.createElement('div');
        resultItem.className = 'search-result-item';
        
        // Extract location properties
        const props = result.properties;
        const name = props.name || props.formatted;
        const address = props.formatted;

        resultItem.innerHTML = `
            <div class="result-name">${name}</div>
            <div class="result-address">${address}</div>
        `;

        // Add click event to select location
        resultItem.addEventListener('click', () => {
            selectLocation(result);
        });

        resultsContainer.appendChild(resultItem);
    });

    resultsContainer.classList.add('active');
}

/**
 * Show "No results found" message
 */
function showNoResults() {
    const resultsContainer = document.getElementById('searchResults');
    resultsContainer.innerHTML = '<div class="search-result-item">No results found</div>';
    resultsContainer.classList.add('active');
}

/**
 * Hide search results dropdown
 */
function hideSearchResults() {
    const resultsContainer = document.getElementById('searchResults');
    resultsContainer.classList.remove('active');
    resultsContainer.innerHTML = '';
}

// ============================================
// LOCATION SELECTION & DISPLAY
// ============================================
/**
 * Select a location and display it on the map
 * @param {Object} location - Location feature from Geoapify
 */
function selectLocation(location) {
    const coords = location.geometry.coordinates;
    const lat = coords[1];
    const lon = coords[0];
    const props = location.properties;

    // Remove existing marker if any
    if (currentMarker) {
        map.removeLayer(currentMarker);
    }

    // Add new marker with popup
    currentMarker = L.marker([lat, lon])
        .addTo(map)
        .bindPopup(`<b>${props.name || props.formatted}</b><br>${props.formatted}`)
        .openPopup();

    // Center map on location with smooth animation
    map.flyTo([lat, lon], 15, {
        duration: 1.5,
        easeLinearity: 0.5
    });

    // Display location details
    displayLocationInfo(location);

    // Hide search results
    hideSearchResults();

    // Update search input
    document.getElementById('searchInput').value = props.formatted;
}

/**
 * Display detailed location information in the info panel
 * @param {Object} location - Location feature from Geoapify
 */
function displayLocationInfo(location) {
    const props = location.properties;
    const coords = location.geometry.coordinates;

    // Show info panel
    const infoPanel = document.getElementById('locationInfo');
    infoPanel.classList.remove('hidden');

    // Update info fields
    document.getElementById('infoAddress').textContent = props.formatted || '-';
    document.getElementById('infoLat').textContent = coords[1].toFixed(6);
    document.getElementById('infoLon').textContent = coords[0].toFixed(6);
    document.getElementById('infoCountry').textContent = props.country || '-';
    document.getElementById('infoCity').textContent = props.city || props.town || props.village || '-';
    document.getElementById('infoPostcode').textContent = props.postcode || '-';

    // Add animation effect
    infoPanel.style.animation = 'none';
    setTimeout(() => {
        infoPanel.style.animation = 'fadeIn 0.3s ease-out';
    }, 10);
}

// ============================================
// EVENT LISTENERS
// ============================================
/**
 * Set up all event listeners
 */
function setupEventListeners() {
    // Search input - autocomplete on typing
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            searchLocation(e.target.value);
        }, 300); // Debounce: wait 300ms after user stops typing
    });

    // Search input - search on Enter key
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            clearTimeout(searchTimeout);
            searchLocation(e.target.value);
        }
    });

    // Search button click
    document.getElementById('searchBtn').addEventListener('click', () => {
        const query = searchInput.value;
        searchLocation(query);
    });

    // Close info panel button
    document.getElementById('closeInfo').addEventListener('click', () => {
        document.getElementById('locationInfo').classList.add('hidden');
    });

    // Hide search results when clicking outside
    document.addEventListener('click', (e) => {
        const searchContainer = document.querySelector('.search-container');
        if (!searchContainer.contains(e.target)) {
            hideSearchResults();
        }
    });
}

// ============================================
// APPLICATION INITIALIZATION
// ============================================
/**
 * Initialize the application when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Initializing Geoapify Map Application...');
    
    // Initialize map
    initMap();
    
    // Setup event listeners
    setupEventListeners();
    
    console.log('✅ Application ready!');
});
