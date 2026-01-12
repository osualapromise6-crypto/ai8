const fetch = require('node-fetch');

module.exports = async function handler(req, res) {
    if (req.method !== "POST") {
        res.status(405).send("Method Not Allowed");
        return;
    }

    const { question } = req.body;

    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-3.5-turbo",
                messages: [{ role: "user", content: question }],
                max_tokens: 150
            })
        });

        const data = await response.json();

        if (!data.choices || !data.choices[0]?.message?.content) {
            throw new Error("No answer returned from OpenAI");
        }

        res.status(200).json({ answer: data.choices[0].message.content });

    } catch (error) {
        console.error("Error in API function:", error);
        res.status(500).json({ answer: "Error: " + error.message });
    }
};