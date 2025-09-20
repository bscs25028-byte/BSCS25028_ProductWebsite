function greet() {
alert("Welcome to PIXE PEARLS!");
}
greet();
document.getElementById("year").innerHTML = new Date().getFullYear();

function instock(id) {
    const check = document.getElementById(id).textContent;
    if (check.toLowerCase().includes('in stock')) {
        alert("Item is in stock");
    } else {
        alert("Sorry,Item is out of stock");
    }
}
function validateForm() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields.");
        return false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return false;
    }

    alert("Message sent successfully!");
    return true;
}
function sendMessage() {
    let input = document.getElementById("msg").value.trim().toLowerCase();
    let chat = document.getElementById("Chat");

    if (input === "") return; // prevent empty message

    // Show user message
    let userMessage = document.createElement("p");
    userMessage.textContent = "You: " + input;
    chat.appendChild(userMessage);

    // Bot reply
    let botMessage = document.createElement("p");
    botMessage.textContent = "Bot: " + getBotResponse(input);
    chat.appendChild(botMessage);

    // Clear input & scroll down
    document.getElementById("msg").value = "";
    chat.scrollTop = chat.scrollHeight;
}

function getBotResponse(input) {
    if (input.includes("hello") || input.includes("hi")) {
        return "Hello! How can I assist you today?";
    } else if (input.includes("help")) {
        return "Sure! What do you need help with?";
    } else if (input.includes("price")) {
        return "Prices range from Rs.250 to Rs.999. Please specify a product.";
    } else if (input.includes("thanks") || input.includes("thank you")) {
        return "You're welcome! 😊";
    } else if (input.includes("products") || input.includes("types")) {
        return "We offer rings, earrings, bracelets, anklets, and necklaces.";
    } else if (input.includes("bye")) {
        return "Goodbye! Have a great day!";
    } else {
        return "Sorry, I didn't understand that. Can you rephrase?";
    }
}
