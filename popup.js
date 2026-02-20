//code to display a popup message when a button is clicked

// get the button element
const btn = document.getElementById("btn");

// add event listener to the button to display a popup message when it is clicked
btn.addEventListener("click", function() {
    alert("Hello! This is a popup message.");
});