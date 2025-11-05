async function listarTodos() {
    const buscaNoBancoDeDados = await fetch('http://localhost:3000/clientes');
    const respostaObtida = await buscaNoBancoDeDados.json();
    console.log(respostaObtida);
    let html = '<table border="1"><tr><th>ID</th><th>Nome</th><th>CPF</th><th>Email</th><th>Endereço</th><th>Telefone</th><th>Senha</th></tr>';


    respostaObtida.forEach(clientes => {
        html += `<tr>
        <td>${clientes.id}</td>
        <td>${clientes.nome}</td>
        <td>${clientes.cpf}</td>
        <td>${clientes.email}</td>
        <td>${clientes.endereco}</td>
        <td>${clientes.telefone}</td>
        <td>${clientes.senha}</td>
        </tr>`;
    });

    html += '</table>';
    document.getElementById('resultado').innerHTML = html;
}
