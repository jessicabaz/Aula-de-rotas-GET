const express = require("express");
const app = express();
const PORT = 3000;

app.get("/hello", (req, res)=>{ // rota
    /// tray catch é dentro da rota
    try {
        const { nome, idade } = req.query;

        // && operador E
        // || operador OU
        // ! operador NOT

        if(nome==undefined || idade==undefined || isNaN(idade)){   /// se não for um numero retorna true
            return res.status(400).send(`Dados obrigatorios não enviados!`);
        }

        const idadeInt = parseFloat(idade);
        res.status(200).send(`<h1>Olá, ${nome}, voce tem ${idadeInt.toFixed(2)} anos!</h1>`);
    } catch (error) {
        console.log(`Erro ao processar olá: ${error}`);
        res.status(500).send(`Erro interno no servidor!`);
    }

});

app.listen(PORT,()=>{
    console.log(`Servidor ouvindo na porta ${PORT}`);
});