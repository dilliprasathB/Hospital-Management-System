const form = document.getElementById("appointmentForm");
const msg = document.getElementById("msg");

form.addEventListener("submit", function(e){

    e.preventDefault();

    msg.innerHTML =
    "Appointment Booked Successfully!";

    form.reset();

});