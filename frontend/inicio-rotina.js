console.log("inicio-rotina.js carregado");

const titulo = document.getElementById("tituloInicioRotina");
const mensagem = document.getElementById("mensagemInicioRotina");
const acoes = document.getElementById("acoesInicioRotina");

async function verificarRotina() {
    let usuario = null;

    try {
        usuario = JSON.parse(localStorage.getItem("usuario") || "null");
    } catch (erro) {
        console.error("Erro ao identificar usuário:", erro);
    }

    if (!usuario || !usuario.id) {
        window.location.href = "login.html";
        return;
    }

    try {
        const resposta = await fetch(
            `http://localhost:3000/buscar-rotina/${usuario.id}`
        );

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error("Não foi possível consultar a rotina.");
        }

        acoes.replaceChildren();

        if (Array.isArray(dados.respostas) && dados.respostas.length === 5) {
            titulo.textContent = `Que bom ter você de volta, ${usuario.nome}! 💜`;

            mensagem.textContent =
                "Sua rotina personalizada está salva. Você pode consultá-la ou refazer o questionário.";

            const botaoVer = document.createElement("button");
            botaoVer.textContent = "Ver minha rotina";
            botaoVer.onclick = () => {
                window.location.href = "cronograma.html";
            };

            const botaoRefazer = document.createElement("button");
            botaoRefazer.textContent = "Refazer questionário";
            botaoRefazer.className = "botao-secundario";
            botaoRefazer.onclick = () => {
                window.location.href = "rotina.html";
            };

            acoes.append(botaoVer, botaoRefazer);

        } else {
            titulo.textContent = "Vamos criar sua rotina? 💜";

            mensagem.textContent =
                "Você ainda não possui uma rotina salva. Responda ao questionário para receber sugestões de cuidados.";

            const botaoCriar = document.createElement("button");
            botaoCriar.textContent = "Criar minha rotina";
            botaoCriar.onclick = () => {
                window.location.href = "rotina.html";
            };

            acoes.appendChild(botaoCriar);
        }

    } catch (erro) {
        console.error("Erro ao verificar rotina:", erro);

        titulo.textContent = "Não foi possível carregar suas informações";
        mensagem.textContent =
            "Verifique se o servidor do Glow Care está funcionando e tente novamente.";

        acoes.replaceChildren();

        const botaoTentar = document.createElement("button");
        botaoTentar.textContent = "Tentar novamente";
        botaoTentar.onclick = verificarRotina;

        acoes.appendChild(botaoTentar);
    }
}

verificarRotina();
