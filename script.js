function sendLocation() {
  const phone = document.getElementById("phone").value;
  const status = document.getElementById("status");

  if (!phone) {
    status.innerText = "Enter phone number!";
    return;
  }

  if (!navigator.geolocation) {
    status.innerText = "Geolocation not supported";
    return;
  }

  status.innerText = "Getting location...";

  navigator.geolocation.getCurrentPosition(position => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    const locationLink = `https://www.google.com/maps?q=${lat},${lon}`;

    // WhatsApp message
    const message = `🚨 My Current Location: ${locationLink}`;

    const whatsappURL = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    // open WhatsApp
    window.open(whatsappURL, "_blank");

    status.innerText = "Location sent via WhatsApp!";
  },
  error => {
    status.innerText = "Location permission denied!";
  });
}