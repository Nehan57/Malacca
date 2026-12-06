
// ======================================
// EMAILJS CONFIGURATION
// ======================================

const PUBLIC_KEY = "xXmttoBdwfXNe0AUs";
const SERVICE_ID = "service_pegud9a";
const TEMPLATE_ID = "template_pmp1kqf";


// ======================================
// INITIALIZE EMAILJS
// ======================================

emailjs.init({
    publicKey: PUBLIC_KEY
});


// ======================================
// SELECT HTML ELEMENTS
// ======================================

const yesBtn = document.getElementById("yesBtn");
const maybeBtn = document.getElementById("maybeBtn");

const tripModal = document.getElementById("tripModal");
const maybeModal = document.getElementById("maybeModal");

const closeModal = document.getElementById("closeModal");
const closeMaybe = document.getElementById("closeMaybe");

const tripForm = document.getElementById("tripForm");
const maybeForm = document.getElementById("maybeForm");

const confirmBtn = document.getElementById("confirmBtn");
const maybeSubmit = document.getElementById("maybeSubmit");

const formMessage = document.getElementById("formMessage");
const maybeMessage = document.getElementById("maybeMessage");


// ======================================
// DATE VALIDATION
// ======================================

const today = new Date();

const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

document.getElementById("tripDate").min = localToday;


// ======================================
// OPEN MODALS
// ======================================

yesBtn.addEventListener("click", () => {
    tripModal.classList.add("show");
});

maybeBtn.addEventListener("click", () => {
    maybeModal.classList.add("show");
});


// ======================================
// CLOSE MODALS
// ======================================

function closeAllModals() {
    tripModal.classList.remove("show");
    maybeModal.classList.remove("show");
}

closeModal.addEventListener("click", closeAllModals);
closeMaybe.addEventListener("click", closeAllModals);

window.addEventListener("click", (event) => {

    if (event.target === tripModal || event.target === maybeModal) {
        closeAllModals();
    }

});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeAllModals();
    }
});


// ======================================
// RESPONSE TIME
// ======================================

function getResponseTime() {

    return new Date().toLocaleString("en-MY", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Asia/Kuala_Lumpur"
    });

}


// ======================================
// SEND EMAIL FUNCTION
// ======================================

async function sendNotification(templateParams) {

    return emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams
    );

}


// ======================================
// YES - CONFIRM TRIP
// ======================================

tripForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const tripDate = document.getElementById("tripDate").value;
    const tripTime = document.getElementById("tripTime").value;
    const startingPoint = document.getElementById("startingPoint").value.trim();

    if (!name || !tripDate || !tripTime || !startingPoint) {
        formMessage.textContent = "Please complete all fields.";
        formMessage.className = "form-message error";
        return;
    }

    confirmBtn.disabled = true;
    confirmBtn.textContent = "SENDING...";

    formMessage.textContent = "";
    formMessage.className = "form-message";

    const templateParams = {

        response: "YES - Confirmed Trip",

        name: name,

        trip_date: tripDate,

        trip_time: tripTime,

        starting_point: startingPoint,

        message: "The Malacca trip invitation was accepted.",

        response_time: getResponseTime()

    };

    try {

        await sendNotification(templateParams);

        formMessage.textContent =
            "Your response has been sent successfully! Thank you.";

        formMessage.className = "form-message success";

        confirmBtn.textContent = "SENT SUCCESSFULLY!";

        tripForm.reset();

    } catch (error) {

        console.error("EmailJS Error:", error);

        formMessage.textContent =
            "Something went wrong. Please try again.";

        formMessage.className = "form-message error";

        confirmBtn.disabled = false;
        confirmBtn.textContent = "CONFIRM TRIP";

    }

});


// ======================================
// MAYBE LATER RESPONSE
// ======================================

maybeForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const name = document.getElementById("maybeName").value.trim();

    if (!name) {
        maybeMessage.textContent = "Please enter your name.";
        maybeMessage.className = "form-message error";
        return;
    }

    maybeSubmit.disabled = true;
    maybeSubmit.textContent = "SENDING...";

    maybeMessage.textContent = "";
    maybeMessage.className = "form-message";

    const templateParams = {

        response: "MAYBE LATER",

        name: name,

        trip_date: "Not selected",

        trip_time: "Not selected",

        starting_point: "Not selected",

        message: "The person selected Maybe Later.",

        response_time: getResponseTime()

    };

    try {

        await sendNotification(templateParams);

        maybeMessage.textContent =
            "Your response has been sent successfully. Thank you!";

        maybeMessage.className = "form-message success";

        maybeSubmit.textContent = "SENT SUCCESSFULLY!";

        maybeForm.reset();

    } catch (error) {

        console.error("EmailJS Error:", error);

        maybeMessage.textContent =
            "Something went wrong. Please try again.";

        maybeMessage.className = "form-message error";

        maybeSubmit.disabled = false;
        maybeSubmit.textContent = "SEND RESPONSE";

    }

});
