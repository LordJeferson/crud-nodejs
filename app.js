const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
 
//importando o arquivo db.js
const db = require('./db');
 
const app = express();
 
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true} ));
app.use(express.static('public'));
 
//CREATE (Cadastro)
app.post('/usuarios', (req, res) =>{
    const { nome, email, telefone } = req.body;
    //conexão com o banco de dados - query = executar código
    const sql = 'INSERT INTO usuarios (nome, email, telefone) VALUES (?,?,?)';
    db.query(sql, [nome, email, telefone], (err) => {
        if (err) return res.status(500). json(err);
        res.json({ message: 'Usuário cadastrado com sucesso!' });
    });
    //err -> erro
});
 
//READ (Listagem)
app.get('/usuarios', (req, res) => {
    db.query('SELECT * FROM usuarios',(err, rows) => {
        if (err) return res.status(500).json(err)
            res.json(rows);
});

});
app.listen(3000, ()=> {
    console.log('Servidor rodando em http://localhost:3000');
});