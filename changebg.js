//code to change the background color of the page when a button is clicked

// get the button element
const btn = document.getElementById("btn");

// add event listener to the button to change the background color of the page
btn.addEventListener("click", function() {
    document.body.style.backgroundColor = "lightblue";
});