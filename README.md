# Estados Brasileiros - API IBGE

Projeto desenvolvido como atividade acadêmica do curso de Ciência da Computação do IFMG, com o objetivo de praticar o consumo de Web Services utilizando JavaScript puro e a API do IBGE.

## Sobre o projeto

A aplicação realiza uma consulta à API do IBGE para obter os estados brasileiros e exibir seus nomes e respectivas siglas em uma página web.

Os dados são recebidos em formato JSON e apresentados dinamicamente na tela por meio da manipulação do DOM.

## Funcionalidades

- **Consulta à API:** busca os estados brasileiros utilizando a API do IBGE.
- **Exibição dos estados:** apresenta o nome e a sigla de cada estado.
- **Ordenação:** os estados são recebidos em ordem alfabética.
- **Tratamento de erros:** identifica problemas durante a requisição.

## Tecnologias utilizadas

- JavaScript
- HTML5
- CSS3
- API do IBGE (Web Services)

## Conceitos praticados

- Consumo de APIs utilizando `fetch()`.
- Requisições HTTP.
- Conversão de respostas para JSON com `response.json()`.
- Promises e encadeamento com `.then()`.
- Tratamento de erros com `.catch()`.
- Manipulação do DOM.
- Criação de elementos HTML com `document.createElement()`.
- Iteração de arrays com `forEach()`.

## Como executar

1. Faça o download ou clone este repositório.
2. Abra a pasta do projeto.
3. Abra o arquivo `index.html` no navegador.
4. Aguarde a consulta à API e a exibição dos estados brasileiros.

É necessário ter conexão com a internet para consultar a API do IBGE.

## Organização dos arquivos

```text
api-estados-ibge/
├── index.html
├── script.js
├── style.css
├── README.md
└── .gitignore
```

## API utilizada

[API de Localidades do IBGE](https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome)

## Observação

Os dados dos estados são obtidos diretamente da API do IBGE durante a execução da aplicação.

Link de acesso no Netlify: https://javascript-puro-webservices-api.netlify.app/

---

Desenvolvido como atividade acadêmica do curso de Ciência da Computação - IFMG.
