function sendMessage() {
    const messageInput = document.getElementById("message");
    const chatBox = document.getElementById("chatBox");
    const sound = document.getElementById("responseSound");

    const message = messageInput.value.trim();
    if (!message) return;

    // User message
    chatBox.innerHTML += `<div class="user"><b>You:</b> ${message}</div>`;
    messageInput.value = "";

    // AI container
    const aiDiv = document.createElement("div");
    aiDiv.className = "bot";
    aiDiv.innerHTML = `<b>AI:</b> <span class="text"></span>`;
    chatBox.appendChild(aiDiv);

    const aiTextSpan = aiDiv.querySelector(".text");

    let soundPlayed = false; // 🔥 important

    const eventSource = new EventSource(
        `/api/chat/stream?message=${encodeURIComponent(message)}`
    );

    eventSource.onmessage = function (event) {

        // 🔊 Play sound ONCE when response starts
        if (!soundPlayed) {
            sound.currentTime = 0;
            sound.play().catch(() => {});
            soundPlayed = true;
        }

        aiTextSpan.textContent += event.data;
        chatBox.scrollTop = chatBox.scrollHeight;
    };

    eventSource.onerror = function () {
        eventSource.close();
    };
}
