const URL = "http://localhost:3000/emprestimos";

document.addEventListener( "DOMContentLoaded", async () => {

    carregarEmprestimos();
});

function escreverEmprestimos (emprestimos) {
    const tbody = document.querySelector('tbody');
    tbody.textContent = '';

    emprestimos.forEach(e => {
        const linha = criarLinha(e);
        tbody.appendChild(linha)
    });
}

function criarCelula( conteudo ) {
  const td = document.createElement('td');
  td.append(conteudo);
  return td;
}

function criarLinha( emprestimo ) {
  const tr = document.createElement('tr');
  tr.appendChild( criarCelula(emprestimo.id) );
  tr.appendChild( criarCelula(emprestimo.dataEmprestimo) );
  tr.appendChild( criarCelula(emprestimo.dataDevolucaoPrevista) );
  tr.appendChild( criarCelula(emprestimo.dataDevolucao || '-') );
  tr.appendChild( criarCelula(emprestimo.status) );
  tr.appendChild( criarCelula(emprestimo.usuario.nome) );
  tr.appendChild( criarCelula( emprestimo.livros.map( l => l.titulo ).join(', ') ) );

  if( emprestimo.status === 'emprestado' || emprestimo.status === 'atrasado' ){
    const button = document.createElement("button");
    button.textContent = "Devolver";

    button.addEventListener( 'click', () => devolverEmprestimo(emprestimo.id) );
    tr.appendChild( criarCelula(button) );

  } else {
    tr.append( criarCelula( "-" ) );
  }
  
  return tr;
}

function devolverEmprestimo( id ){
    fetch( `${URL}/${id}`, {
        method: "PATCH",
        headers: {  
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            status: "devolvido",
            dataDevolucao: new Date().toISOString().split('T')[0]
        })
    })
    .then(response => response.json())
    .then(data => {
            console.log("Devolvido com Sucesso:", data);
            location.reload();
        })
    .catch(error => {
        console.error("Erro ao devolver:", error);
    });
}

async function marcarAtrasados(emprestimos) {
    const hoje = new Date();

    for (const e of emprestimos) {
      const dataPrevista = new Date(e.dataDevolucaoPrevista);
      if (!e.dataDevolucao && hoje > dataPrevista && e.status !== 'atrasado') {
        alterarStatusParaAtrasado( e.id );
      }
    }

    escreverEmprestimos(emprestimos);
}

async function carregarEmprestimos () {
    fetch(URL)
        .then(response => response.json())
        .then(emprestimos => {
            console.log("carregado com sucesso:", emprestimos);
            marcarAtrasados(emprestimos);
            escreverEmprestimos(emprestimos);
        })
        .catch(error => {
            console.error("Erro ao carregar dados:", error);
        });
}

function alterarStatusParaAtrasado( id ){
    fetch(`${URL}/${id}`, {
          method: 'PATCH',
          headers: { 
            'Content-Type': 'application/json' 
        },
          body: JSON.stringify({ 
            status: 'atrasado' 
        })
        })
    .then(response => response.json())
    .catch(error => {
        console.error("Erro ao atualizar o status dos empréstimos atrasados:", error);
    });
}