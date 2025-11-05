// 1. Create an empty paragraph and a selection list with three options in HTML. Create a Javascript function called "resetScreen" to print the label "Where do you want to travel?" in the paragraph and change the options of the list with France, Italy, and Spain. Call the function from an HTML button.

function resetScreen() {
    document.querySelector("#label").innerHTML = "Where do you want to travel?"; // or
    // label.innerHTML = "Where do you want to travel?"; 
    options.innerHTML = "<option value='1'>France</option><option value='2'>Italy</option><option value='3'>Spain</option>";
}

// 2. Create a div container (black border) with a paragraph inside in HTML. Create a Javascript function called "revealGender" to display the label "It's a boy" or "It's a girl" randomly. Use different CSS styles for each case. Call the function from an HTML button.

function revealGender() {
    let random = Math.round(Math.random()); // returns 0 or 1
    if (random == 0) {
        genderLabel.innerHTML = "It's a BOY!!";
        genderLabel.style.fontFamily = "Arial";
        genderLabel.style.fontWeight = "bold";
        genderLabel.style.color = "blue";
        genderLabel.style.fontSize = "32px";
        genderBox.style.backgroundColor = "lightBlue";
    }
    else {
        genderLabel.innerHTML = "It's a GIRL!!";
        genderLabel.style.fontFamily = "Calibri";
        genderLabel.style.fontWeight = "lighter";
        genderLabel.style.color = "red";
        genderLabel.style.fontSize = "42px";
        genderBox.style.backgroundColor = "lightPink";
    }
}

/* 3. Create a textbox and a div container (black order) with a paragraph inside in HTML. Create a Javascript function called "showColor" to display the color entered by the user in the paragraph and set the background color of the div container to that color. Call the function from an HTML button.

HINT: Use property value to read the current value of the textbox */

function showColor() {
    //let label = document.getElementById("colorLabel");
    //let color = document.getElementById("color");
    //let box = document.getElementById("colorBox");
    colorLabel.textContent = "You chose the color " + color.value;
    colorBox.style.backgroundColor = color.value;
}

/* For extra credit (2 bonus) :

4. Create a selection list called "continent" with three options (Africa, Asia, Europe) in HTML. Create an empty paragraph and a selection list called "country" with three options in HTML. Create a Javascript function called "renderCountries" to change the options of the list based on the value of "Continent" (France, Italy, and Spain for Europe; Thailand, Cambodia, and Vietnam for Asia; and Congo, Zymbawe, and South Africa for Africa). Call the function from an HTML button. */

function renderCountries() {
    let selection = document.getElementById("continent").value;
    switch (selection) {
        case "continent1":
            country.innerHTML = "<option value='country1'>Congo</option><option value='country2'>Zymbawe</option><option value='country3'>South Africa</option>";
            break;
        case "continent2":
            country.innerHTML = "<option value='country1'>Thailand</option><option value='country2'>Cambodia</option><option value='country3'>Vietnam</option>";
            break;
        case "continent3":
            country.innerHTML = "<option value='country1'>France</option><option value='country2'>Italy</option><option value='country3'>Spain</option>";
            break;
    }
}