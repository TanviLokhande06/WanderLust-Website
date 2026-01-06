const axios = require("axios");

module.exports.geocodeLocation = async (location) => {
    const url = "https://nominatim.openstreetmap.org/search";

    const response = await axios.get(url, {
        params: {
            q: location,
            format: "json",
            limit: 1,
        },
        headers: {
            "User-Agent": "wanderlust-app"
        }
    });

    if (!response.data || response.data.length === 0) {
        return null;
    }

    return {
        lat: parseFloat(response.data[0].lat),
        lng: parseFloat(response.data[0].lon),
    };
};
