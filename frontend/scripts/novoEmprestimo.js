document.addEventListener( "DOMContentLoaded", () => {

    carregarUsuarios();
    carregarLivros();

    const button = document.querySelector("button");
    button.addEventListener( 'click', cadastrarEmprestimo );
});

async function carregarUsuarios() {
    fetch("http://localhost:3000/usuarios")
    .then(response => response.json())
    .then(usuarios => {
            console.log("carregado com sucesso:", usuarios);
            preencherUsuarios(usuarios);
        })
        .catch(error => {
            console.error("Erro ao carregar dados:", error);
        });
}

async function carregarLivros() {
    fetch("http://localhost:3000/livros")
    .then( response => response.json() )
    .then( livros => {
        console.log("carregado com sucesso:", livros);
        preencherLivros(livros);
    })
    .catch(error => {
        console.error("Erro ao carregar dados:", error);
    });
}

function preencherUsuarios( usuarios ) {
    const select = document.getElementById("usuarioSelect");
    select.textContent = '';

    usuarios.forEach( u => {
      const option = document.createElement('option');
      option.value = u.id;
      option.textContent = u.nome;
      select.appendChild(option);
    });
}

function preencherLivros( livros ) {
    const container = document.getElementById("livrosCheckboxContainer");
    container.textContent = '';

    livros.forEach( l => {
      const label = document.createElement('label');
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.value = l.id;

      checkbox.disabled = l.qtdDisponivel === 0;

      label.appendChild(checkbox);
      label.appendChild(document.createTextNode(` ${l.titulo} (${l.qtdDisponivel} disponíveis)`));

      container.appendChild(label);
      container.appendChild(document.createElement('br'));
    });
}

async function cadastrarEmprestimo (event) {
    event.preventDefault();

    const usuarioId = Number( document.getElementById('usuarioSelect').value );

    const checkboxes = document.querySelectorAll('#livrosCheckboxContainer input[type="checkbox"]:checked');
    const livroIds = Array.from(checkboxes).map(cb => Number(cb.value));

    if (livroIds.length === 0) {
        alert('Selecione pelo menos um livro!');
        return;
    }

    const dataEmprestimo = document.getElementById('dataEmprestimo').value;
    const dataPrevista = document.getElementById('dataPrevista').value;

    await salvarEmprestimo({usuarioId, livroIds, dataEmprestimo, dataPrevista});

    alert("Cadastrado com sucesso!");

    const form = document.querySelector("form");
    form.reset();
}

async function salvarEmprestimo({usuarioId, livroIds, dataEmprestimo, dataPrevista}) {
    fetch('http://localhost:3000/emprestimos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        usuarioId,
        livroIds,
        dataEmprestimo,
        dataDevolucaoPrevista: dataPrevista
      })
    })
    .then(response => response.json())
    .then(data => {
        console.log("Cadastrado com Sucesso:", data);
    })
    .catch(error => {
        console.error("Erro ao cadastrar dados:", error);
        alert("Erro ao cadastrar empréstimo");
    });
}