const express = require("express");
const cors = require("cors");
const db = require("./database");
const bcrypt = require("bcrypt");

const app = express();


// Permitir conexão com o site
app.use(cors());


// Permitir receber dados em JSON
app.use(express.json());



// Teste do servidor

app.get("/", (req, res) => {

    res.send("Glow Care API funcionando 💜");

});

// Cadastro de usuário

app.post("/cadastro", async (req, res) => {

    const { nome, email, senha } = req.body;
    
// Validação dos dados

if(!nome || !email || !senha){

    return res.status(400).json({

        mensagem:"Preencha todos os campos."

    });

}



const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


if(!formatoEmail.test(email)){

    return res.status(400).json({

        mensagem:"Digite um email válido."

    });

}



if(senha.length < 8){

    return res.status(400).json({

        mensagem:"A senha deve ter pelo menos 8 caracteres."

    });

}

    const senhaCriptografada = await bcrypt.hash(senha, 10);


    db.run(
        `
        INSERT INTO usuarios (nome, email, senha)
        VALUES (?, ?, ?)
        `,
        [nome, email, senhaCriptografada],

        function(erro){

            if(erro){

                return res.status(400).json({
                    mensagem:"Esse email já está cadastrado."
                });

            }


            res.json({

                mensagem:"Usuário cadastrado com sucesso! 💜"

            });


        }

    );


});

// Login de usuário

app.post("/login", (req, res) => {

    const { email, senha } = req.body;


    db.get(
        "SELECT * FROM usuarios WHERE email = ?",
        [email],

        async (erro, usuario) => {


        if(erro){

                return res.status(500).json({

                    mensagem:"Erro no servidor."

                });

            }



            if(!usuario){

                return res.status(400).json({

                    mensagem:"Email ou senha incorretos."

                });

            }



            const senhaCorreta = await bcrypt.compare(
                senha,
                usuario.senha
            );



            if(!senhaCorreta){

                return res.status(400).json({

                    mensagem:"Email ou senha incorretos."

                });

            }



            res.json({

                mensagem:"Login realizado com sucesso! 💜",

                usuario:{
                    id: usuario.id,
                    nome: usuario.nome,
                    email: usuario.email
                }
            });


        }

    );


});

/* SALVAR OU ATUALIZAR A ROTINA */

app.post("/salvar-rotina", (req, res) => {

    const { usuarioId, respostas } = req.body;

    if (!usuarioId || !Array.isArray(respostas) || respostas.length !== 5) {
        return res.status(400).json({
            mensagem: "Dados da rotina inválidos."
        });
    }

    const respostasJSON = JSON.stringify(respostas);

    db.run(
        `
        INSERT INTO respostas_rotina (usuario_id, respostas)
        VALUES (?, ?)
        ON CONFLICT(usuario_id)
        DO UPDATE SET respostas = excluded.respostas
        `,
        [usuarioId, respostasJSON],
        function (erro) {

            if (erro) {
                console.error("Erro ao salvar rotina:", erro);

                return res.status(500).json({
                    mensagem: "Não foi possível salvar sua rotina."
                });
            }

            res.json({
                mensagem: "Rotina salva com sucesso! 💜"
            });

        }
    );

});


/* BUSCAR A ROTINA DO USUÁRIO */

app.get("/buscar-rotina/:usuarioId", (req, res) => {

    const usuarioId = req.params.usuarioId;

    db.get(
        `
        SELECT respostas
        FROM respostas_rotina
        WHERE usuario_id = ?
        `,
        [usuarioId],
        (erro, resultado) => {

            if (erro) {
                console.error("Erro ao buscar rotina:", erro);

                return res.status(500).json({
                    mensagem: "Erro ao buscar sua rotina."
                });
            }

            if (!resultado) {
                return res.json({
                    respostas: null
                });
            }

            res.json({
                respostas: JSON.parse(resultado.respostas)
            });

        }
    );

});

// Porta do servidor

const PORT = 3000;


app.listen(PORT, () => {

    console.log(`Servidor rodando na porta ${PORT}`);

});
