function obterUsuarioLogado() {
    try {
        const usuario = JSON.parse(
            localStorage.getItem("usuario") || "null"
        );

        if (usuario) {
            return usuario;
        }
    } catch (erro) {
        console.error("Erro ao carregar usuário:", erro);
    }

    const nomeSalvo = localStorage.getItem("usuarioNome");

    if (nomeSalvo) {
        return { nome: nomeSalvo };
    }

    return null;
}

function sairDaConta() {
    localStorage.removeItem("usuario");
    localStorage.removeItem("usuarioNome");

    window.location.href = "index.html";
}

function atualizarSessao() {

    const usuario = obterUsuarioLogado();

    const areaUsuario = document.getElementById("areaUsuario");
    const nomeUsuario = document.getElementById("nomeUsuario");
    const botaoSair = document.getElementById("botaoSair");
    const linkLogin = document.getElementById("linkLogin");
    const linkMinhaRotina = document.getElementById("linkMinhaRotina");

    if (usuario) {

        if (areaUsuario) {

            const paginaAtual = window.location.pathname
                .split("/")
                .pop() || "index.html";
        
            const paginasComSaudacao = [
                "index.html",
                "inicio-rotina.html",
                "cronograma.html"
            ];
        
            areaUsuario.hidden = !paginasComSaudacao.includes(paginaAtual);
        }

        if (nomeUsuario) {
            nomeUsuario.textContent =
                `Olá, ${usuario.nome || usuario.nomeUsuario || "usuário"}! 💜`;
        }

        if (botaoSair) {
            botaoSair.style.display = "inline-block";
            botaoSair.onclick = sairDaConta;
        }

        if (linkLogin) {
            linkLogin.style.display = "none";
        }

        if (linkMinhaRotina) {
            linkMinhaRotina.style.display = "inline-block";
        }

    } else {

        if (areaUsuario) {
            areaUsuario.hidden = true;
        }

        if (botaoSair) {
            botaoSair.style.display = "none";
        }

        if (linkLogin) {
            linkLogin.style.display = "inline-block";
        }

        if (linkMinhaRotina) {
            linkMinhaRotina.style.display = "none";
        }
    }
}

document.addEventListener("DOMContentLoaded", atualizarSessao);
