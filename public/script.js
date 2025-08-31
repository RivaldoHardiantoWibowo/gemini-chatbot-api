const form = document.getElementById("chat-form");
  const input = document.getElementById("user-input");
  const chatBox = document.getElementById("chat-box");

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const userMessage = input.value.trim();
    if (!userMessage) return;

    appendBubble("user", userMessage);
    input.value = "";

    const botBubble = appendBubble("bot", "Gemini is thinking...");

    try {
      const response = await fetch("/generate-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: userMessage }),
      });

      const data = await response.json();

      const htmlResponse = marked.parse(data.result || "No response from AI");

      botBubble.innerHTML = `
        <div class="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl max-w-1/2 prose prose-sm">
          ${htmlResponse}
        </div>
      `;
    } catch (error) {
      botBubble.innerHTML = `
        <div class="bg-red-200 text-red-800 px-4 py-2 rounded-2xl max-w-xs">
          Error: ${error.message}
        </div>
      `;
    }

    chatBox.scrollTop = chatBox.scrollHeight;
  });

  function appendBubble(sender, text) {
    const wrapper = document.createElement("div");
    wrapper.className = sender === "user" ? "flex justify-end" : "flex justify-start";

    const bubbleClass =
      sender === "user"
        ? "bg-indigo-600 text-white"
        : "bg-gray-200 text-gray-800";

    wrapper.innerHTML = `
      <div class="${bubbleClass} px-4 py-2 rounded-2xl max-w-1/2">
        ${sender === "bot" ? marked.parse(text) : text}
      </div>
    `;

    chatBox.appendChild(wrapper);
    chatBox.scrollTop = chatBox.scrollHeight;
    return wrapper; 
  }