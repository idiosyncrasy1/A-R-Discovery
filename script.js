// ✅ ADD THIS - Configuration
const API_BASE_URL = 'https://your-backend-api.com'; // Backend will give you this URL
let artistsData = [];
let filteredArtists = [];

// ✅ ADD THIS - Fetch real data from backend
async function fetchArtistsFromBackend() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/artists`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching artists:', error);
        throw error;
    }
}

// ✅ ADD THIS - Fetch statistics
async function fetchStatsFromBackend() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/stats`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching stats:', error);
        return null;
    }
}

// ✅ ADD THIS - Loading state
function showLoading() {
    const container = document.getElementById('artists-container');
    container.innerHTML = `
        <div class="loading-state" style="text-align: center; padding: 60px 20px;">
            <div class="spinner" style="
                border: 4px solid rgba(255,255,255,0.1);
                border-top: 4px solid #a855f7;
                border-radius: 50%;
                width: 50px;
                height: 50px;
                animation: spin 1s linear infinite;
                margin: 0 auto 20px;
            "></div>
            <p style="color: #9ca3af; font-size: 18px;">Loading artists...</p>
        </div>
    `;
}

// ✅ ADD THIS - Error state
function showError(message) {
    const container = document.getElementById('artists-container');
    container.innerHTML = `
        <div class="error-state" style="text-align: center; padding: 60px 20px;">
            <div style="font-size: 48px; margin-bottom: 20px;">❌</div>
            <p style="color: #ef4444; font-size: 18px; margin-bottom: 20px;">${message}</p>
            <button onclick="init()" style="
                padding: 12px 24px;
                background: #a855f7;
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-size: 16px;
            ">Try Again</button>
        </div>
    `;
}

// ✅ ADD THIS - CSS for spinner animation
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);