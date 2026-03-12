
let FirstName = "Arthur";
let LastName = "Veloso";
let FavSinger = "Tim Maia"

console.log(` Hi! My name is ${FirstName} ${LastName} and my favorite singer is ${FavSinger}`);

let someText = "JavaScript is super fun!"

console.log(`The string length is ${someText.length}`);


console.log(`The firts character is: ${someText[0]}`);

console.log(`The firts character is: ${someText[someText.length-1]}`);

let cityInput = "LodOn";

console.log(`Empty spaces removed: ${cityInput.trim()}`);
console.log(`Empty spaces removed and uppercase: ${cityInput.trim().toUpperCase()}`);
 
let tempCelsius = 25;

let temFaren = (tempCelsius * 9/5) + 32;
console.log( `25 Celsius is ${temFaren} Farenheit.`);

let score = 0;
score += 10;
score = score *2;
score++;
console.log(`Final score ${score}`);

function  calcArea(num1,num2) {
return (num1 * num2);
}

let result = calcArea(12,20);
console.log(`Area of rectangle 12 by 20: ${result}`);

// function to demonstrate type coercion
function demonstrateCoercion(value1, value2) {
    console.log(`Addition: ${value1} + ${value2} = ${value1 + value2}`);
    console.log(`Subtraction: ${value1} - ${value2} = ${value1 - value2}`);
    console.log(`Multiplication: ${value1} * ${value2} = ${value1 * value2}`);
    console.log(`Division ${value1} / ${value2} = ${value1 / value2}`);
}
    
demonstrateCoercion(5, "10");
demonstrateCoercion("5", 10);

////////////////////////////////////////////////////////

///const mainHeading = document.createElement("h1");

//mainHeading.innerText = "Welcome to JavaScript";

//document.body.appendChild(mainHeading);

// 1. Create the element
//const introPara = document.createElement("p");

// 2. Add content
//introPara.innerText = "This entire page was generated using JavaScript code. No HTML tags were written in the body.";

// 3. Append to the web page
// This will appear UNDER the heading we added previously
//document.body.appendChild(introPara);

// 1. Create
//const subHeading = document.createElement("h2");

// 2. Add Content
//subHeading.innerText = "About the DOM";

// 3. Append
//document.body.appendChild(subHeading);

// === NESTING ELEMENTS ===

// A. Create the container (section)
//const heroSection = document.createElement("section");

// B. Create the content (paragraph)
//const heroText = document.createElement("p");/
//heroText.innerText = "This paragraph is nested inside a section.";

// C. Append the paragraph TO THE SECTION
//heroSection.appendChild(heroText);

// D. Append the section TO THE BODY
//document.body.appendChild(heroSection);

// === NESTING ELEMENTS ===

// A. Create the container (section)
//const anotherSection = document.createElement("section");
//anotherSection.id = "important-note"; // Give it a unique ID

// B. Create the content (paragraph)
//const someMessage = document.createElement("p");
//someMessage.innerText = "This text message is nested inside a section with a unique ID of important-note.";

// C. Append the paragraph TO THE SECTION
// (We add the child to the specific parent, not the body)
//anotherSection.appendChild(someMessage);

// D. Append the section TO THE BODY
// (Now we add the parent (and its children) to the page)
//document.body.appendChild(anotherSection);

// 1. Create a container
//const note = document.createElement("div");

// 2. Add content INCLUDING HTML tags
// The browser will render the <b> and <br> tags correctly
//note.innerHTML = "<b>Note:</b> Access is granted.<br>Please proceed to the <i>Lobby</i>.";

// 3. Append to body
//document.body.appendChild(note);

// === ADDING AN IMAGE ===

// 1. Create the image element
//const myImage = document.createElement("img");

// 2. Set the attributes (Source and Alt text)
//myImage.src = "https://placedog.net/500/280";
//myImage.alt = "A cute puppy";

// 3. Append to the web page
//document.body.appendChild(myImage);

//////////////////////////////////////////////////////////////////////


