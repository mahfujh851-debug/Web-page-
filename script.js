// Lamp ON/OFF control

function toggleLamp() {

    const lamp = document.querySelector(".lamp");

    lamp.classList.toggle("active");

}


// Name input function

// function showName() {

//     const display = document.getElementById("displayName");

//     display.innerHTML = "Ma Choda";

//     display.style.fontSize = "80px";
//     display.style.fontWeight = "bold";
//     display.style.textShadow = "0 0 20px white";
// }
function showName() {

    const name = document.getElementById("nameInput").value;

    const display = document.getElementById("displayName");


    if (name.trim() === "") {

        display.innerHTML = "Please enter your name";

    } else {

        display.innerHTML =
        "Welcome<br>" +
        name + "<br>" +
        "Ma Choda";

        display.style.fontSize = "70px";
        display.style.fontWeight = "bold";
        display.style.textShadow = "0 0 20px white";

    }

}