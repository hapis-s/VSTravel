document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phoneNumber").value.trim();
    const participants = document.getElementById("participants").value;
    const departure = document.getElementById("departure").value;
    const returnDate = document.getElementById("returnDate").value;
    const destination = document.getElementById("destination").value;

    let message = "";

    if (name === "") {
        message = "Please enter your full name.";
    } else if (phone === "" || phone.length < 8) {
        message = "Phone number is required and must be at least 8 digits.";
    } else if (participants === "" || parseInt(participants) <= 0) {
        message = "Participants must be greater than 0.";
    } else if (departure === "") {
        message = "Please select a departure date.";
    } else if (returnDate === "") {
        message = "Please select a return date.";
    } else if (new Date(returnDate) <= new Date(departure)) {
        message = "Return date must be after departure date.";
    } else if (destination === "") {
        message = "Please select a destination.";
    }

    const formMessage = document.getElementById("formMessage");

    if (message) {
        formMessage.style.color = "red";
        formMessage.textContent = message;
    } else {
        formMessage.style.color = "green";
        formMessage.textContent = "Booking submitted successfully!";
        document.getElementById("bookingForm").reset();
    }
});

