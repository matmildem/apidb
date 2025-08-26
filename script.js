const pageInput = document.getElementById("pageInput")
const searchbtn = document.getElementById("searchbtn")
const resultsDiv = document.getElementById("itens")
//const passbtn = document.getElementById("passbtn")

async function fetchCharacters(meta){
    resultsDiv.innerHTML = "<p>carregando...</p>"
    console.log(resultsDiv)

    try{
        const response = await fetch(`https://dragonball-api.com/api/characters?meta=${meta}`)
        const data = await response.json()
       console.log(data)

       if (data.error){
        resultsDiv.innerHTML = "<p>Pagina invalida! Tente outra. (1/42)</p>"
        return
       }
       resultsDiv.innerHTML = ""
       data.results.forEach(character=>{
            const card = document.createElement("div")
            card.className = "card"
            card.innerHTML = `
            <img src="${character.image}"alt="${character.name}">
            <h3>${character.name}</h3>
            <p><strong>ki:</strong>${character.ki}<p/>
            <p><strong>race:</strong>${character.race}<p/>
            `

            resultsDiv.appendChild(card)
       })
    }catch(error){
        console.log("deu ruim")
      resultsDiv.innerHTML = "<p>Erro ao buscar personagem!!!</p>"
    }
}
searchbtn.addEventListener("click",()=>{
    const meta = pageInput.value.trim()
    if(meta){
        fetchCharacters(meta)
     }else{
        resultsDiv.innerHTML = "<p>digite um número de página </p>"
     }
})
//passbtn.addEventListener("click",
 //  if (page){
      //   fetchCharacters(page)
 //   }
//})

fetchCharacters(1)