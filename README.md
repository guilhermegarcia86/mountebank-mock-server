# Mountebank Mock Server

Este projeto é um servidor de mocks utilizando o [Mountebank](https://www.mbtest.org/), ideal para simular APIs e facilitar o desenvolvimento e testes de aplicações que dependem de integrações externas.

## Tecnologias Utilizadas

- [Node.js](https://nodejs.org/)
- [Mountebank](https://www.mbtest.org/)
- [npm](https://www.npmjs.com/)

## Instalação

1. Clone o repositório:
    ```
    git clone https://github.com/seu-usuario/mountebank-mock-server.git
    cd mountebank-mock-server
    ```

2. Instale as dependências:
    ```
    npm install
    ```

## Como rodar localmente

1. Inicie o servidor Mountebank:
    ```
    npm start
    ```

2. O servidor estará disponível em `http://localhost:2525`.

3. Para adicionar ou modificar mocks, edite os arquivos de imposters conforme a documentação do Mountebank.

## Documentação

- [Documentação oficial do Mountebank](https://www.mbtest.org/docs/api/overview)