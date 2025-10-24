function buscarPais() {
    const pais = document.getElementById('pais').value

    console.log(pais)
    buscarApi(pais)
}

async function buscarApi(pais) {
    const dados = await fetch(`https://restcountries.com/v3.1/name/${pais}`).then(res => res.json());
    console.log(dados);

    mostraInfos(dados)
}


function mostraInfos(dados) {
    const pais = dados[0]; 

    document.getElementById('name').innerHTML = "Nome do país : " + pais.name.common ;


    const idiomas = pais.languages ? Object.values(pais.languages).join(", ") : "Não disponível";
    document.getElementById('idioma').innerHTML = "Idioma falado: " + idiomas;

    document.getElementById('population').innerHTML =  "Quantidade de habitantes: "+pais.population.toLocaleString();

    const capital = pais.capital ? pais.capital[0] : "Não disponível";
    document.getElementById('capital').innerHTML = "Capital: "+capital;

    const continentes = pais.continents ? pais.continents.join(", ") : "Não disponível";
    document.getElementById('continents').innerHTML = "Continente: "+continentes;

    let moedas = "Não disponível";
    if (pais.currencies) {
        moedas = Object.values(pais.currencies)
            .map(c => `${c.name} (${c.symbol})`)
            .join(", ");
    }

    document.getElementById('currencies').innerHTML = "Moeda: "+moedas;

    document.getElementById('flag').src = pais.flags.png;

    const mapaUrl = pais.maps ? pais.maps.googleMaps : "#";
    const mapaLink = document.getElementById('mapa');
    mapaLink.href = mapaUrl;
    mapaLink.innerHTML = "Ver no Mapa 🌎";
}
