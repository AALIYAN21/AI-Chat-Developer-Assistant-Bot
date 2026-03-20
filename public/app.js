const chatMain = document.getElementById("chat-main");
const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");

let messageHistory = [];

function renderMessages() {
    chatMain.innerHTML = "";

    if (messageHistory.length === 0) {
        const hint = document.createElement("div");
        hint.className = "status";
        hint.textContent = "Type a question to start the Gemini developer chat.";
        chatMain.appendChild(hint);
    }

    messageHistory.forEach((message) => {
        const bubble = document.createElement("div");
        bubble.className = `bubble ${message.role}`;

        const role = document.createElement("div");
        role.className = "role";
        role.textContent = message.role === "user" ? "You" : "Gemini";

        const text = document.createElement("div");
        text.textContent = message.text;

        bubble.appendChild(role);
        bubble.appendChild(text);
        chatMain.appendChild(bubble);
    });

    chatMain.scrollTop = chatMain.scrollHeight;
}

async function sendMessage(userText) {
    messageHistory.push({ role: "user", text: userText });
    renderMessages();

    const typing = document.createElement("div");
    typing.className = "status";
    typing.textContent = "Gemini is thinking...";
    chatMain.appendChild(typing);
    chatMain.scrollTop = chatMain.scrollHeight;

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ messages: messageHistory }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Request failed");
        }

        messageHistory.push({ role: "assistant", text: data.reply });
    } catch (error) {
        messageHistory.push({ role: "assistant", text: `Error: ${error.message}` });
    } finally {
        renderMessages();
        userInput.value = "";
        userInput.focus();
    }
}

chatForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = userInput.value.trim();
    if (!text) return;

    sendMessage(text);
});

renderMessages();