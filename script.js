
const form = document.getElementById("resForm");
const msg = document.getElementById("reserved");
const dateInput = document.getElementById("date");
const dateToday = new Date();
const dateLocal = new Date(dateToday.getTime() - dateToday.getTimezoneOffset() * 60000).toISOString().split("T")[0];

dateInput.min = dateLocal;

form.addEventListener("submit", function(event) {

    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value;
    const date = dateInput.value;
    const time = document.getElementById("time").value;
    const guests = Number(document.getElementById("guests").value);

    msg.innerHTML = "";
    msg.className = "";

    if (name === "" || email === "" || date === "" || time === "" || document.getElementById("guests").value === "") {
        msg.className = "error";
        msg.textContent = "Please enter all the fields needed for reservation.";
        return;
    }

    if (guests < 1 || guests > 10) {
        msg.className = "error";
        msg.textContent = "Only 1 to 10 guests are allowed to reserve per table. Please try again.";
        return;
    }

    msg.className = "done";

    msg.innerHTML = `
        <h3>You are now reserved in the restaurant</h3>
        <br>
        <strong>Reservation Details:</strong>
        <p>Name: ${convert(name)}</p>
        <p>Email: ${convert(email)}</p>
        <p>Date: ${convert(date)}</p>
        <p>Time: ${convert(time)}</p>
        <p>Guests: ${guests}</p>
    `;

});

function convert(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[character];
    });
}
