


const button = document.getElementById('botao');

button.onclick = async function buscarPersonagem(event) {

    event.preventDefault()

    

    const characterId = document.querySelector('#characterId').value
    const url = `https://rickandmortyapi.com/api/character/${characterId}`

    


    
    const resposta = await fetch(url)
    const dados = await  resposta.json()

    console.log(dados)
    


    const img = document.getElementById('img')
    document.getElementById('characterName').innerHTML = `${dados.name}`
    document.getElementById('characterStatus').innerHTML = `${dados.status}`
    document.getElementById('characterSpecies').innerHTML = `${dados.species}`
    document.getElementById('characterGender').innerHTML = `${dados.gender}`
    document.getElementById('characterOrigin').innerHTML = `${dados.origin.name}`
    document.getElementById('characterLocation').innerHTML =  `${dados.location.name}`
    

    img.src = dados.image
    
    
    
}








