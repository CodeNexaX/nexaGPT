   const API_KEY = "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"; 

        async function sendMessage() {
            const input = document.getElementById('userInput');
            const messagesDiv = document.getElementById('messages');
            const btn = document.getElementById('sendBtn');
            const text = input.value.trim();
            if (!text) return;

            // Disable button and clear input
            btn.disabled = true;
            input.value = '';

            // 1. User Message Row
            messagesDiv.innerHTML += `
                <div class="message-row">
                    <div class="avatar user-avatar"></div>
                    <div class="text"><b>You</b><br>${text}</div>
                </div>`;

            try {
                const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${API_KEY}`
                    },
                   // ... الكود اللي قبل هذا خليه كيف ما هو

body: JSON.stringify({
    model: "llama-3.3-70b-versatile",
    messages: [
        { 
            role: "system", 
            content: "أنت هو nexaGPT، مساعد ذكي تم تطويرك من طرف [code.nexa.x]. إذا سألك أحد 'من صنعك؟' أجب دائماً بأنك من تطوير [اسمك] ولا تذكر Meta أو Facebook أبداً." 
        },
        { 
            role: "user", 
            content: text 
        }
    ]
})

// ... بقية الكود خليه كيف ما هو
                });

                const data = await response.json();
                const aiResponse = data.choices[0].message.content;

                // 2. AI Message Row (with Grey Background)
                messagesDiv.innerHTML += `
                    <div class="message-row ai-row">
                        <div class="avatar ai-avatar"></div>
                        <div class="text"><b>nexa</b><br>${aiResponse}</div>
                    </div>`;

            } catch (err) {
                messagesDiv.innerHTML += `<div class="message-row ai-row" style="color:red">Error calling API.</div>`;
            }

            btn.disabled = false;
            messagesDiv.scrollTop = messagesDiv.scrollHeight;
        }


        