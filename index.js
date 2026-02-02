
const btn =  document.getElementById("action-btn")
const translated =  document.getElementById("translator")
const form = document.getElementById("form")
const originalText = document.getElementById("textToTranslate")


form.addEventListener('submit', async function(e)
{
    e.preventDefault()

    let html = ""

       const selected = document.querySelector('input[name="language"]:checked');
       const language = selected.value
       const text = document.getElementById("textToTranslate").value

        // const response = await client.responses.create({
        //     model: "gpt-5",
        //     input: `Translate ${text} into ${selected.value}`
        // });

        //console.log(response.output_text);

        try {
        const url = "https://openai-api-worker.monicalaurenzana.workers.dev"
    
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(`Translate ${text} into ${selected.value}`)
        })
        const data = await response.json()
        console.log(data)
        
        html = `<h2>Original Text 👇</h2> 
       <textarea id="textToTranslate" class="text-area">${text}</textarea>
       <h2>Your translation 👇</h2>
       <div id="translationArea">
       <textarea id="translatedText" class="text-area">${data.output_text}</textarea>
       <button id="restart-btn" onclick="location.reload()">Start Over</button>
       </div>
       `

       translated.innerHTML = html
    } catch (err) {
        console.error(err.message)
        loadingArea.innerText = 'Unable to access AI. Please refresh and try again'
    }


})

