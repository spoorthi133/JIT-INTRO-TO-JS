// increase the count when the button is clicked and display the count

// get the button element and initialize count to 0
let btn = document.getElementById("btn");
let count = 0;

// add event listener to the button to increment count and display it
btn.addEventListener("click", function(){count++;

document.getElementById("count").innerText=count;

});


//count.html contains html code for a button and a div to display the count. The button has an id of "btn" and the div has an id of "count". When the button is clicked, the count is incremented and displayed in the div.