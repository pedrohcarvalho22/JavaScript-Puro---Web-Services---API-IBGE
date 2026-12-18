fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome")
  .then(response => response.json())
  .then(estados => {
    let lista = document.getElementById('lista-estados'); 
    estados.forEach(estado =>{
        let item = document.createElement('li');
        item.textContent = estado.nome + " (" + estado.sigla + ")";
        lista.appendChild(item);
    })
  })
  .catch((erro) => {
    console.error('Erro:', erro);
  });