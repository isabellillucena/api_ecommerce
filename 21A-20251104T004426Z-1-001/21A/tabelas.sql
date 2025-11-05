CREATE DATABASE api_ecommerce;
USE api_ecommerce;

CREATE TABLE clientes (
  id INT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  cpf VARCHAR(14) NOT NULL,
  email VARCHAR(100) NOT NULL,
  endereco VARCHAR(200),
  telefone VARCHAR(15),
  senha VARCHAR(36) NOT NULL
);

SELECT * FROM clientes;