// Sample data - Replace with real API calls in production
const artistsData = [
{
id: 1,
name: "Amara Soul",
genre: "Afrobeats",
region: "Nigeria",
location: "Lagos, Nigeria",
image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amara",
status: "viral"
},
{
id: 2,
name: "DJ Kwame",
genre: "Amapiano",
region: "South Africa",
location: "Johannesburg, SA",
image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Kwame",
status: "rising",
},
{
id: 3,
name: "Blessing Voice",
genre: "Gospel",
region: "Kenya",
location: "Nairobi, Kenya",
image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Blessing",
status: "rising"
},
{
id: 4,
name: "Trap King",
genre: "Hip-Hop/Rap",
region: "Ghana",
location: "Accra, Ghana",
image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Trap",
status: "steady"
},
{
id: 5,
name: "Melodia",
genre: "Afro-Pop",
region: "ganda",
location: "Kampala, Uganda",
image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Melodia",
status: "viral"
},
{
id: 6,
name: "Rhythm Quest",
genre: "Afrobeats",
region: "Nigeria",
location: "Abuja, Nigeria",
image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rhythm",
status: "steady"
},
{
id: 7,
name: "Soulful Jane",
genre: "Gospel",
region: "Kenya",
location: "Mombasa, Kenya",
image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jane",
status: "rising"
},
{
id: 8,
name: "AfroKing",
genre: "Afrobeats",
region: "Nigeria",
location: "Port Harcourt, Nigeria",
image: "https://api.dicebear.com/7.x/avataaars/svg?seed=AfroKing",
status: "viral"
},
{
id: 9,
name: "DJ Sunrise",
genre: "Amapiano",
region: "South Africa",
location: "Cape Town, SA",
image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sunrise",
status: "rising"
},
{
id: 10,
name: "MC Thunder",
genre: "Hip-Hop/Rap",
region: "Ghana",
location: "Kumasi, Ghana",
image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Thunder",
status: "steady"
},
{
id: 11,
name: "Harmony",
genre: "Afro-Pop",
region: "Uganda",
location: "Entebbe, Uganda",
image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Harmony",
status: "rising"
},
{
id: 12,
name: "Beat Master",
genre: "Amapiano",
region: "South Africa",
location: "Durban, SA",
image: "https://api.dicebear.com/7.x/avataaars/svg?seed=BeatMaster",
status: "viral"
}
];

let filteredArtists = [artistsData];

// Initialize the application
function init() {
renderArtistsList(filteredArtists);
attachEventListeners();
}

// Render artists list
function renderArtistsList(artists) {
const container = document.getElementById("artists-list-container");


if (artists.length === 0) {
    container.innerHTML = '<div class="no-results">No artists found matching your criteria</div>';
    return;
}

container.innerHTML = artists.map(artist => `
    <div class="artist-list-card">
        <img src="${artist.image}" alt="${artist.name}" class="artist-list-avatar">
        <div class="artist-list-name">${artist.name}</div>
        <div class="artist-list-genre">${artist.genre}</div>
        <div class="artist-list-region">${artist.location}</div>
        <span class="status-badge status-${artist.status}" style="margin-top: 15px; display: inline-block;">
            ${getStatusLabel(artist.status)}
        </span>
    </div>
`).join('');


}

// Helper function to get status label
function getStatusLabel(status) {
const labels = {
"viral": "Viral 🔥",
"rising": "Rising 🚀",
"steady": "Steady 📈"
};
return labels[status];
}

// Filter artists based on user input
function filterArtists() {
const searchTerm = document.getElementById("artist-search").value.toLowerCase();
const genreFilter = document.getElementById("genre-filter").value;
const regionFilter = document.getElementById("region-filter").value;


filteredArtists = artistsData.filter(artist => {
    const matchesSearch = artist.name.toLowerCase().includes(searchTerm) || 
                         artist.location.toLowerCase().includes(searchTerm);
    
    const matchesGenre = genreFilter === 'all' || 
                        artist.genre.toLowerCase().replace(/\//g, '').replace(/\s/g, '') === genreFilter;
    
    const matchesRegion = regionFilter === 'all' || 
                         artist.region.toLowerCase().replace(/\s/g, '-') === regionFilter;
    
    return matchesSearch && matchesGenre && matchesRegion;
});

renderArtistsList(filteredArtists);
 

}

// Attach event listeners to filter controls
function attachEventListeners() {
document.getElementById("artist-search").addEventListener("input", filterArtists);
document.getElementById("genre-filter").addEventListener("change", filterArtists);
document.getElementById('region-filter').addEventListener('change', filterArtists);
}

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init); 