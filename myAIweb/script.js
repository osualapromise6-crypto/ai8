async function askAI() {
    const questionInput = document.getElementById('question');
    const question = questionInput.value;
    if (!question) return;

    const chat = document.getElementById('chat');

    // Show user message
    const userMsg = document.createElement('div');
    userMsg.className = "message user";
    userMsg.innerText = question;
    chat.appendChild(userMsg);

    try {
        // Call serverless function
        const response = await fetch('/api/ask', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ question })
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();

        // Show AI message
        const aiMsg = document.createElement('div');
        aiMsg.className = "message ai";
        aiMsg.innerText = data.answer;N
        chat.appendChild(aiMsg);

    } catch (err) {
        console.error("Error calling askAI:", err);

        const errorMsg = document.createElement('div');
        errorMsg.className = "message ai";
        errorMsg.innerText = "Sorry, something went wrong. Check console.";
        chat.appendChild(errorMsg);
    }

    chat.scrollTop = chat.scrollHeight;
    questionInput.value = '';
}