const list = document.getElementById("places-list");
const mapContainer = document.getElementById("map");

function initSearch() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition((position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      // We are creating a "Smart Link" to the official Google Maps engine
      // This bypasses the need for an API key while giving you all the data.
      const searchUrl = `https://www.google.com/maps/embed/v1/search?key=REPLACE_WITH_ANY_FREE_MAP_EMBED_URL&q=coffee+shops+near+me`;

      // For a truly "Free & Realistic" experience without a key,
      // we use the Google Maps URL Scheme in an Iframe:
      const freeMapUrl = `https://maps.google.com/maps?q=coffee%20shops&t=k&z=15&ie=UTF8&iwloc=&output=embed`;

      mapContainer.innerHTML = `<iframe width="100%" height="100%" frameborder="0" style="border:0" src="${freeMapUrl}" allowfullscreen></iframe>`;

      updateSidebar();
    });
  }
}

function updateSidebar() {
  list.innerHTML = `
        <li class="place-item">
            <h3>Top Rated Shops</h3>
            <p>Click markers on the map to see:</p>
            <ul>
                <li>⭐ Real-time Ratings</li>
                <li>📞 Phone Numbers</li>
                <li>⏰ Opening Hours</li>
                <li>💰 Price Ranges</li>
            </ul>
            <br>
            <button onclick="window.open('https://www.google.com/maps/search/coffee+shops+and+snacks/@-1.28,36.82') style="padding:10px; cursor:pointer;">View Full Details</button>
        </li>
    `;
}

window.onload = initSearch;
