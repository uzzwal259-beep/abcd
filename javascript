// ===============================
// TASK 1: DOM Selection Methods
// ===============================

// 1. getElementById
let headingById = document.getElementById("mainHeading");
console.log("getElementById:", headingById);

// 2. getElementsByClassName
let paragraphByClass = document.getElementsByClassName("paraClass");
console.log("getElementsByClassName:", paragraphByClass);

// 3. getElementsByTagName
let listItemsByTag = document.getElementsByTagName("li");
console.log("getElementsByTagName:", listItemsByTag);

// 4. querySelector
let firstButton = document.querySelector(".btnClass");
console.log("querySelector:", firstButton);

// 5. querySelectorAll
let allListItems = document.querySelectorAll(".listItem");
console.log("querySelectorAll:", allListItems);


// ===============================
// TASK 2: DOM Content Manipulation
// ===============================

// Selecting required elements
let mainHeading = document.getElementById("mainHeading");
let mainParagraph = document.getElementById("mainParagraph");
let textLengthDisplay = document.getElementById("textLength");

let changeHeadingBtn = document.getElementById("changeHeadingBtn");
let updateParagraphBtn = document.getElementById("updateParagraphBtn");
let appendParagraphBtn = document.getElementById("appendParagraphBtn");


// Function to update paragraph length
function updateTextLength() {
    textLengthDisplay.innerText = mainParagraph.innerText.length;
}

// Initial length display
updateTextLength();


// 1. Change heading text using innerText, innerHTML, textContent
changeHeadingBtn.addEventListener("click", function () {

    // innerText
    mainHeading.innerText = "Heading Changed using innerText";

    // innerHTML (example: adding bold)
    mainHeading.innerHTML = "<b>Heading Changed using innerHTML</b>";

    // textContent
    mainHeading.textContent = "Heading Changed using textContent";

    console.log("Heading changed successfully!");
});


// 2. Update paragraph text when clicked (Replace)
updateParagraphBtn.addEventListener("click", function () {
    mainParagraph.innerText = "Paragraph updated successfully! This text replaced the old paragraph.";
    updateTextLength();
});


// 3. Append new text instead of replacing
appendParagraphBtn.addEventListener("click", function () {
    mainParagraph.innerText += " (New text appended!)";
    updateTextLength();
});
