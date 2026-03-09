document.addEventListener( "DOMContentLoaded", () => {

    carregarAutores();

    const button = document.querySelector("button");
    button.addEventListener( 'click', cadastrarLivro );
});

async function carregarAutores() {
    fetch("http://localhost:3000/autores")
    .then(response => response.json())
    .then(autores => {
            console.log("carregado com sucesso:", autores);
            preencherAutores(autores);
        })
        .catch(error => {
            console.error("Erro ao carregar dados:", error);
        });
}

function preencherAutores( autores ){
    const select = document.getElementById("autorSelect");
    select.textContent = '';

    autores.forEach( a => {
      const option = document.createElement('option');
      option.value = a.id;
      option.textContent = a.nome;
      select.appendChild(option);
    });
}

async function cadastrarLivro(event) {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const anoPublicacao = document.getElementById("anoPublicacao").value;
    const isbn = document.getElementById("isbn").value;
    const qtdDisponivel = Number ( document.getElementById('qtdDisponivel').value );
    const autorId = Number( document.getElementById('autorSelect').value );

    await salvarLivro({ titulo, anoPublicacao, isbn, qtdDisponivel, autorId});

    alert("Cadastrado com sucesso!");

    const form = document.querySelector("form");
    form.reset();
}

async function salvarLivro({ titulo, anoPublicacao, isbn, qtdDisponivel, autorId }) {
    fetch("http://localhost:3000/livros", {
        method: "POST",
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
        titulo,
        anoPublicacao,
        isbn,
        qtdDisponivel,
        autorId
      })
    })
    .then(response => response.json())
    .then(data => {
        console.log("Cadastrado com Sucesso:", data);
    })
    .catch(error => {
        console.error("Erro ao cadastrar dados:", error);
        alert("Erro ao cadastrar livro");
    });
}