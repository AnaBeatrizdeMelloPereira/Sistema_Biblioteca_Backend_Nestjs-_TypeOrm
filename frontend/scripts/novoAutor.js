document.addEventListener( "DOMContentLoaded", () => {
    const button = document.querySelector("button");
    button.addEventListener( 'click', cadastrarAutor );
});

async function cadastrarAutor(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const nacionalidade = document.getElementById("nacionalidade").value;
    const dataNascimento = document.getElementById("dataNascimento").value;

    await salvarAutor({nome, nacionalidade, dataNascimento});

    alert("Cadastrado com sucesso!");

    const form = document.querySelector("form");
    form.reset();
}

async function salvarAutor({nome, nacionalidade, dataNascimento}) {
    fetch('http://localhost:3000/autores', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nome,
        nacionalidade,
        dataNascimento
      })
    })
    .then(response => response.json())
    .then(data => {
        console.log("Cadastrado com Sucesso:", data);
    })
    .catch(error => {
        console.error("Erro ao cadastrar dados:", error);
        alert("Erro ao cadastrar autor");
    });
}