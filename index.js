const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

let salarios = [];

app.get('/', (req, res) => {
    res.send(`
        <h2>Cadastro de Salários</h2>
        <form method="POST" action="/add">
            <input type="number" name="salario" placeholder="Digite um salário" required />
            <button type="submit">Adicionar</button>
        </form>
        <form method="GET" action="/resultado">
            <button type="submit">Ver Resultado</button>
        </form>
    `);
});

app.post('/add', (req, res) => {
    const salario = Number(req.body.salario);
    salarios.push(salario);
    res.redirect('/');
});

app.get('/resultado', (req, res) => {
    if (salarios.length === 0) {
        return res.send("Nenhum salário cadastrado.");
    }

    const maior = Math.max(...salarios);

    res.send(`
        <h2>Resultados</h2>
        <p><strong>Lista:</strong> ${salarios.join(', ')}</p>
        <p><strong>Maior salário:</strong> ${maior}</p>
        <a href="/">Voltar</a>
    `);
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});
