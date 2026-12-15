// Welcome message
console.log("Welcome to AI Study Assistant!");

// Feature buttons
function openFeature(feature) {

    if (feature === "chat") {
        openChat();
    }

    else if (feature === "notes") {
        generateNotes();
    }

    else if (feature === "pdf") {
        uploadPDF();
    }

    else if (feature === "quiz") {
        startQuiz();
    }
}

// AI Chatbot
function openChat() {
    let question = prompt("What would you like to ask?");

    if (question) {
        alert("Your question: " + question +
        "\n\nAI Chatbot will be connected soon!");
    }
}

// Notes Generator
function generateNotes() {
    let topic = prompt("Enter a topic for your notes:");

    if (topic) {
        alert("Notes for " + topic +
        " will be generated here soon!");
    }
}

// PDF Summarizer
function uploadPDF() {
    alert("PDF Summarizer feature is coming soon!");
}

// Quiz Generator
function startQuiz() {
    let answer = prompt(
        "Quick Quiz!\n\nWhat does HTML stand for?\n\nA. Hyper Text Markup Language\nB. High Tech Modern Language\nC. Hyper Transfer Machine Language"
    );

    if (answer) {
        if (answer.toUpperCase() === "A") {
            alert("Correct answer! 🎉");
        } else {
            alert("Oops! The correct answer is A.");
        }
    }
}
// STUDYBOT CHAT FUNCTION

async function sendMessage() {

    let input = document.getElementById("userInput");
    let chatBox = document.getElementById("chatBox");

    let message = input.value.trim();

    if (message === "") {
        alert("Please type a question first!");
        return;
    }

    let userMessage = document.createElement("p");
    userMessage.textContent = "You: " + message;
    chatBox.appendChild(userMessage);

    input.value = "";

    let botMessage = document.createElement("p");
    botMessage.textContent = "StudyBot: Thinking...";
    chatBox.appendChild(botMessage);

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: message })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong");
        }

        botMessage.textContent = "StudyBot: " + data.reply;

    } catch (error) {
        botMessage.textContent = "StudyBot: Sorry, something went wrong. Please try again.";
        console.error(error);
    }

    chatBox.scrollTop = chatBox.scrollHeight;
}