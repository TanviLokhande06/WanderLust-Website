const sampleListings = [
    {
        title: "Cozy Beachfront Cottage",
        description: "Escape to this charming beachfront cottage for a relaxing getaway. Enjoy stunning ocean views and easy access to the beach.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b" },
        price: 1500,
        location: "Malibu",
        country: "United States",
        category: "amazing-pools",
        geometry: { type: "Point", coordinates: [-118.7798, 34.0259] }
    },
    {
        title: "Modern Loft in Downtown",
        description: "Stay in the heart of the city in this stylish loft apartment. Perfect for urban explorers!",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470" },
        price: 1200,
        location: "New York City",
        country: "United States",
        category: "iconic-cities",
        geometry: { type: "Point", coordinates: [-74.0060, 40.7128] }
    },
    {
        title: "Mountain Retreat",
        description: "Unplug and unwind in this peaceful mountain cabin.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d" },
        price: 1000,
        location: "Aspen",
        country: "United States",
        category: "mountains",
        geometry: { type: "Point", coordinates: [-106.8370, 39.1911] }
    },
    {
        title: "Historic Villa in Tuscany",
        description: "Experience the charm of Tuscany in this beautifully restored villa.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1566073771259-6a8506099945" },
        price: 2500,
        location: "Florence",
        country: "Italy",
        category: "iconic-cities",
        geometry: { type: "Point", coordinates: [11.2558, 43.7696] }
    },
    {
        title: "Secluded Treehouse Getaway",
        description: "Live among the treetops in this unique treehouse retreat.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4" },
        price: 800,
        location: "Portland",
        country: "United States",
        category: "camping",
        geometry: { type: "Point", coordinates: [-122.6765, 45.5231] }
    },
    {
        title: "Beachfront Paradise",
        description: "Step out of your door onto the sandy beach. This beachfront condo offers the ultimate relaxation.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9" },
        price: 2000,
        location: "Cancun",
        country: "Mexico",
        category: "amazing-pools",
        geometry: { type: "Point", coordinates: [-86.8515, 21.1619] }
    },
    {
        title: "Rustic Cabin by the Lake",
        description: "Spend your days fishing and kayaking on the serene lake.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b" },
        price: 900,
        location: "Lake Tahoe",
        country: "United States",
        category: "mountains",
        geometry: { type: "Point", coordinates: [-120.0440, 39.0968] }
    },
    {
        title: "Luxury Penthouse with City Views",
        description: "Indulge in luxury living with panoramic city views.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd" },
        price: 3500,
        location: "Los Angeles",
        country: "United States",
        category: "trending",
        geometry: { type: "Point", coordinates: [-118.2437, 34.0522] }
    },
    {
        title: "Ski-In/Ski-Out Chalet",
        description: "Hit the slopes right from your doorstep.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb" },
        price: 3000,
        location: "Verbier",
        country: "Switzerland",
        category: "mountains",
        geometry: { type: "Point", coordinates: [7.2280, 46.0961] }
    },
    {
        title: "Safari Lodge in the Serengeti",
        description: "Experience the thrill of the wild in this comfortable safari lodge.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e" },
        price: 4000,
        location: "Serengeti National Park",
        country: "Tanzania",
        category: "trending",
        geometry: { type: "Point", coordinates: [34.6857, -2.3333] }
    },
    {
        title: "Historic Canal House",
        description: "Stay in a piece of history in this beautifully preserved canal house.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4" },
        price: 1800,
        location: "Amsterdam",
        country: "Netherlands",
        category: "iconic-cities",
        geometry: { type: "Point", coordinates: [4.9041, 52.3676] }
    },
    {
        title: "Private Island Retreat",
        description: "Have an entire island to yourself for a truly exclusive and unforgettable vacation experience.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1618140052121-39fc6db33972" },
        price: 10000,
        location: "Fiji",
        country: "Fiji",
        category: "trending",
        geometry: { type: "Point", coordinates: [178.0650, -17.7134] }
    },
    {
        title: "Charming Cottage in the Cotswolds",
        description: "Escape to the picturesque Cotswolds in this quaint and charming cottage with a thatched roof.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1602088113235-229c19758e9f" },
        price: 1200,
        location: "Cotswolds",
        country: "United Kingdom",
        category: "farms",
        geometry: { type: "Point", coordinates: [-1.8433, 51.8330] }
    },
    {
        title: "Historic Brownstone in Boston",
        description: "Step back in time in this elegant historic brownstone located in the heart of Boston.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1533619239233-6280475a633a" },
        price: 2200,
        location: "Boston",
        country: "United States",
        category: "rooms",
        geometry: { type: "Point", coordinates: [-71.0589, 42.3601] }
    },
    {
        title: "Beachfront Bungalow in Bali",
        description: "Relax on the sandy shores of Bali in this beautiful beachfront bungalow with a private pool.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1602391833977-358a52198938" },
        price: 1800,
        location: "Bali",
        country: "Indonesia",
        category: "amazing-pools",
        geometry: { type: "Point", coordinates: [115.1889, -8.4095] }
    },
    {
        title: "Mountain View Cabin in Banff",
        description: "Enjoy breathtaking mountain views from this cozy cabin in the Canadian Rockies.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb" },
        price: 1500,
        location: "Banff",
        country: "Canada",
        category: "mountains",
        geometry: { type: "Point", coordinates: [-115.5724, 51.1784] }
    },
    {
        title: "Art Deco Apartment in Miami",
        description: "Step into the glamour of the 1920s in this stylish Art Deco apartment in South Beach.",
        image: { filename: "listingimage", url: "https://plus.unsplash.com/premium_photo-1670963964797-942df1804579" },
        price: 1600,
        location: "Miami",
        country: "United States",
        category: "rooms",
        geometry: { type: "Point", coordinates: [-80.1918, 25.7617] }
    },
    {
        title: "Tropical Villa in Phuket",
        description: "Escape to a tropical paradise in this luxurious villa with a private infinity pool in Phuket.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1470165301023-58dab8118cc9" },
        price: 3000,
        location: "Phuket",
        country: "Thailand",
        category: "amazing-pools",
        geometry: { type: "Point", coordinates: [98.3933, 7.8804] }
    },
    {
        title: "Historic Castle in Scotland",
        description: "Live like royalty in this historic castle in the Scottish Highlands.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1585543805890-6051f7829f98" },
        price: 4000,
        location: "Scottish Highlands",
        country: "United Kingdom",
        category: "castles",
        geometry: { type: "Point", coordinates: [-4.2026, 56.8169] }
    },
    {
        title: "Desert Oasis in Dubai",
        description: "Experience luxury in the middle of the desert in this opulent oasis in Dubai with a private pool.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1518684079-3c830dcef090" },
        price: 5000,
        location: "Dubai",
        country: "United Arab Emirates",
        category: "domes",
        geometry: { type: "Point", coordinates: [55.2708, 25.2048] }
    },
    {
        title: "Rustic Log Cabin in Montana",
        description: "Unplug and unwind in this cozy log cabin surrounded by the natural beauty of Montana.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f" },
        price: 1100,
        location: "Montana",
        country: "United States",
        category: "camping",
        geometry: { type: "Point", coordinates: [-109.5337, 46.8797] }
    },
    {
        title: "Beachfront Villa in Greece",
        description: "Enjoy the crystal-clear waters of the Mediterranean in this beautiful beachfront villa on a Greek island.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f" },
        price: 2500,
        location: "Mykonos",
        country: "Greece",
        category: "amazing-pools",
        geometry: { type: "Point", coordinates: [25.3298, 37.4467] }
    },
    {
        title: "Eco-Friendly Treehouse Retreat",
        description: "Stay in an eco-friendly treehouse nestled in the forest. It's the perfect escape for nature lovers.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1488462237308-ecaa28b729d7" },
        price: 750,
        location: "Costa Rica",
        country: "Costa Rica",
        category: "camping",
        geometry: { type: "Point", coordinates: [-84.0907, 9.9281] }
    },
    {
        title: "Historic Cottage in Charleston",
        description: "Experience the charm of historic Charleston in this beautifully restored cottage with a private garden.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904" },
        price: 1600,
        location: "Charleston",
        country: "United States",
        category: "rooms",
        geometry: { type: "Point", coordinates: [-79.9311, 32.7765] }
    },
    {
        title: "Lakefront Cabin in New Hampshire",
        description: "Spend your days by the lake in this cozy cabin in the scenic White Mountains of New Hampshire.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1578645510447-e20b4311e3ce" },
        price: 1200,
        location: "New Hampshire",
        country: "United States",
        category: "mountains",
        geometry: { type: "Point", coordinates: [-71.5724, 43.1939] }
    },
    {
        title: "Luxury Villa in the Maldives",
        description: "Indulge in luxury in this overwater villa in the Maldives with stunning views of the Indian Ocean.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1439066615861-d1af74d74000" },
        price: 6000,
        location: "Maldives",
        country: "Maldives",
        category: "amazing-pools",
        geometry: { type: "Point", coordinates: [73.5093, 4.1755] }
    },
    {
        title: "Arctic Glass Igloo",
        description: "Northern lights viewing stay.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1519681393784-d120267933ba" },
        price: 2800,
        location: "Lapland",
        country: "Finland",
        category: "arctic",
        geometry: { type: "Point", coordinates: [25.7482, 67.9222] }
    },
    {
        title: "Floating Houseboat",
        description: "Stay on water in comfort.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" },
        price: 2000,
        location: "Kerala",
        country: "India",
        category: "boats",
        geometry: { type: "Point", coordinates: [76.2711, 9.9312] }
    },
    {
        title: "Organic Farm Stay in Tuscany",
        description: "Experience authentic countryside living on a working organic farm surrounded by vineyards and olive groves.",
        image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef" },
        price: 1300,
        location: "Tuscany",
        country: "Italy",
        category: "farms",
        geometry: { type: "Point", coordinates: [11.1726, 43.4628] }
    },
];

module.exports = { data: sampleListings };
