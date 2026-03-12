function openMap() {
  window.open("https://www.google.com/maps/search/pets+grooming+shop+near+me/");
}

function findVet() {
  alert("Finding nearby veterinary hospitals...");
  window.open(
    "https://www.google.com/maps/search/veterinary+hospital+near+me/",
  );
}

function toggleChatbot(){
let bot = document.getElementById("chatbot-container");
bot.style.display = bot.style.display === "flex" ? "none" : "flex";
}

function sendMessage(){
let input = document.getElementById("userInput");
let message = input.value.toLowerCase();
let chat = document.getElementById("chatbot-messages");

chat.innerHTML += "<p><b>You:</b> "+input.value+"</p>";

let reply = "Sorry, I don't understand.";

if(message.includes("dog bite"))
reply = "Wash the wound with soap and water and go to a vet immediately.";

else if(message.includes("vomiting"))
reply = "Do not give food for few hours and provide water. Visit a vet if it continues.";

else if(message.includes("injury"))
reply = "Stop bleeding with clean cloth and contact nearest veterinary doctor.";

else if(message.includes("emergency"))
reply = "Please click the 'Report Emergency' button or contact the nearest vet.";

chat.innerHTML += "<p><b>PetSOS Bot:</b> "+reply+"</p>";

input.value="";
chat.scrollTop = chat.scrollHeight;
}