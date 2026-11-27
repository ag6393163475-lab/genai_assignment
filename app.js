// Grab DOM elements
const chatForm   = document.getElementById('chatForm');
const userInput  = document.getElementById('userInput');
const chatWindow = document.getElementById('chatWindow');

// Utility: add a message bubble
function addMessage(text, sender = 'bot') {
  const div = document.createElement('div');
  div.className = `message ${sender}`;
  div.textContent = text;
  chatWindow.appendChild(div);
  // Auto‑scroll to newest message
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

// Form submit handler
chatForm.addEventListener('submit', e => {
  e.preventDefault();
  const question = userInput.value.trim();
  if (!question) return;

  // Show the user’s question
  addMessage(question, 'user');
  userInput.value = '';

  // ----- Tutor logic -----
  // Simple echo reply – replace with an LLM API call if you want AI‑powered answers.
  const answer = `I heard you ask: “${question}”. Here’s a quick reply – I’m your tutoring bot!`;

  // Simulate a short delay for realism
  setTimeout(() => addMessage(answer, 'bot'), 300);
});
