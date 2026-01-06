console.log("Map JS loaded");
console.log("Coords:", window.coords);

if (!Array.isArray(window.coords)) {
    console.error("Invalid coordinates, map not rendered");
} else {
    const [lng, lat] = window.coords;

    const map = L.map("map").setView([lat, lng], 13);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
    }).addTo(map);

    L.marker([lat, lng]).addTo(map).bindPopup(`<h6><b>${window.listingLocation}</b></h6><p>Exact location provided after booking</p>`).openPopup();
}