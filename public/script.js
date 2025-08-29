const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let userMessage = input.value.trim();
  if (!userMessage) return;

  appendMessage("user", userMessage);
  input.value = "";

  const thinkingMessage = appendMessage("bot", "Gemini is thinking...");

  // Send message to backend
  sendMessageToBackend(userMessage)
    .then((response) => {
      // Replace "Thinking..." with actual response
      thinkingMessage.textContent =
        response.result || "Sorry, no response received.";
    })
    .catch((error) => {
      console.error("Error:", error);
      thinkingMessage.textContent = "Failed to get response from server.";
    });
});

function appendMessage(sender, text) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;

  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;

  return msg; // Return the message element for later modification
}

async function sendMessageToBackend(message) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messages: [{ role: "user", content: message }],
    }),
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return await response.json();
}