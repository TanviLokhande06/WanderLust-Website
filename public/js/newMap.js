document.getElementById("listingForm").addEventListener("submit", (e) => {
  if (!selectedLatLng) {
    e.preventDefault();
    alert("Please search & select location on map");
    return;
  }

  const form = e.target;

  // Remove old hidden inputs if any
  form.querySelectorAll(".coord-input").forEach(i => i.remove());

  const lngInput = document.createElement("input");
  lngInput.type = "hidden";
  lngInput.name = "listing[geometry][coordinates][]";
  lngInput.value = selectedLatLng.lng;
  lngInput.classList.add("coord-input");

  const latInput = document.createElement("input");
  latInput.type = "hidden";
  latInput.name = "listing[geometry][coordinates][]";
  latInput.value = selectedLatLng.lat;
  latInput.classList.add("coord-input");

  form.append(lngInput, latInput);
});