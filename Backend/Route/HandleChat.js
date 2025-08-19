const express = require('express')
const router = express.Router()
const API_KEY = 'AIzaSyAA09GEQmHfbzQsUQ5jysjwKlLlQZ-NBDQ'
// const buildPrompt = (userQuestion) => `
// Act as a concise, no-fluff AI. Answer questions using only relevant facts, steps, or examples. 
// Avoid greetings, intros, and background context unless requested.
// Use bullet points or clear formatting. Keep answers short, helpful, and structured.
// Question: ${userQuestion}

// Answer:
// `;

router.post('/chat', async (req, res) => {
    const { Prompt } = req.body
    // const fullPrompt = buildPrompt(Prompt);
    console.log(Prompt)
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`;

    const requestBody = {
        contents: [
            {
                parts: [
                    {
                        text: `${Prompt}`
                    }
                ]
            }
        ]
    };
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody),
        }).then(async (data) => {
            const content = await data.json()
            const result = content?.candidates?.[0].content?.parts?.[0]?.text;
            if (result) {
                res.send(result)
            } else {
                res.send('error try again')
            }
        })
    } catch (err) {
        console.log(err)
    }
})

module.exports = router