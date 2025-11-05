const express = require('express');
const cors = require('cors');
const acessaBancoNoServidor = require('./acessaBancoNoServidor');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Criar cliente
app.post('/clientes', (req, res) => {
    const { id, nome, cpf, email, endereco, telefone, senha } = req.body;

    const codigoDoMySQL = 'INSERT INTO clientes nome, cpf, email, endereco, telefone, senha) VALUES (?, ?, ?, ?, ?, ?, ?)';

    acessaBancoNoServidor.query(codigoDoMySQL, [ nome, cpf, email, endereco, telefone, senha], (err, results) => {
        if (err) {
            return res.json({ error: 'Erro ao cadastrar' });
        }
        res.json({ message: 'Cliente cadastrado!' });
    });
});

// Listar clientes
app.get('/clientes', (req, res) => {
    const codigoDoMySQL = 'SELECT id, nome, cpf, email, endereco, telefone, senha FROM clientes';

    acessaBancoNoServidor.query(codigoDoMySQL, (err, results) => {
        if (err) {
            return res.json({ error: 'Erro ao buscar' });
        }
        res.json(results);
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});
