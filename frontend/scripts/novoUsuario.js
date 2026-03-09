document.addEventListener( "DOMContentLoaded", () => {
    const button = document.querySelector("button");
    button.addEventListener( 'click', cadastrarUsuario );
});

async function cadastrarUsuario(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const telefone = document.getElementById("telefone").value;
    const email = document.getElementById("email").value;

    const data = new Date().toISOString().split('T')[0];

    await salvarUsuario({nome, email, telefone, data});

    alert("Cadastrado com sucesso!");

    const form = document.querySelector("form");
    form.reset();
}

async function salvarUsuario({nome, email, telefone, data}) {
    fetch('http://localhost:3000/usuarios', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nome,
        email,
        telefone,
        dataCadastro: data
      })
    })
    .then(response => response.json())
    .then(data => {
        console.log("Cadastrado com Sucesso:", data);
    })
    .catch(error => {
        console.error("Erro ao cadastrar dados:", error);
        alert("Erro ao cadastrar usuário");
    });
}