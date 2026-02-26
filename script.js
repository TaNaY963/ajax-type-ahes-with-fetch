// URL containing city and state data (JSON file)
const endpoint =
  'https://gist.githubusercontent.com/Miserlou/c5cd8364bf9b2420bb29/raw';

// Store cities here after fetching
const cities = [];

// Fetch data from API
fetch(endpoint)
  .then(response => response.json())
  .then(data => cities.push(...data)); 
// Spread operator pushes all data into cities array


// Function to find matches based on input
function findMatches(wordToMatch, cities) {
  return cities.filter(place => {
    // Create regex for search (case insensitive)
    const regex = new RegExp(wordToMatch, 'gi');
    
    // Match against city name or state name
    return place.city.match(regex) || place.state.match(regex);
  });
}


// Format population with commas
function numberWithCommas(x) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}


// Display matching results
function displayMatches() {
  const matchArray = findMatches(this.value, cities);

  const html = matchArray.map(place => {
    const regex = new RegExp(this.value, 'gi');

    // Highlight matching text
    const cityName = place.city.replace(regex, `<span class="hl">${this.value}</span>`);
    const stateName = place.state.replace(regex, `<span class="hl">${this.value}</span>`);

    return `
      <li>
        <span>${cityName}, ${stateName}</span>
        <span>${numberWithCommas(place.population)}</span>
      </li>
    `;
  }).join('');

  suggestions.innerHTML = html;
}


// Select input and suggestions list
const searchInput = document.querySelector('.search');
const suggestions = document.querySelector('.suggestions');

// Add event listeners
searchInput.addEventListener('change', displayMatches);
searchInput.addEventListener('keyup', displayMatches);