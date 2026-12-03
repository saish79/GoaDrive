
// CHANGE THIS TO YOUR WHATSAPP NUMBER
// Use country code 91, without + or spaces.

const whatsappNumber = "919226875707";


// BOOK A PARTICULAR CAR

function bookCar(carName) {

    const message =
        `Hello GoaDrive! I want to book ${carName} in Goa. Please share availability and rental details.`;

    const url =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");

}


// GENERAL CONTACT BUTTON

function contactUs() {

    const message =
        "Hello GoaDrive! I want information about your car rental services in Goa.";

    const url =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");

}
