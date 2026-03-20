// verify that the page is linked right -- remove later
console.log("Hello World");

const timeOfDay = " evening";
const greetMsgEl = document.getElementById("greeting-message-field");

const sanitizedTime = (time) => time.toLowerCase().trim();

if (sanitizedTime(timeOfDay) === "morning") {
  greetMsgEl.textContent = "Good Morning!";
} else if (sanitizedTime(timeOfDay) === "afternoon") {
  greetMsgEl.textContent = "Good Afternoon!";
} else if (sanitizedTime(timeOfDay) === "evening") {
  greetMsgEl.textContent = "Good Evening!";
} else {
  greetMsgEl.textContent = "Time of Day is unknown";
}
