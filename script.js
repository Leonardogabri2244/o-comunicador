
const perguntas = [
    {
        pergunta: "1. Você recebe um e-mail dizendo que sua conta será bloqueada. O que fazer?",
        alternativas: [
            "Clicar imediatamente no link",
            "Verificar pelo site ou aplicativo oficial",
            "Responder informando sua senha"
        ],
        correta: 1,
        explicacao: "Empresas legítimas não precisam que você informe sua senha por e-mail."
    },
    {
        pergunta: "2. Uma pessoa pede seu código de confirmação do WhatsApp. O que fazer?",
        alternativas: [
            "Enviar o código",
            "Compartilhar apenas se conhecer a pessoa",
            "Nunca compartilhar o código"
        ],
        correta: 2,
        explicacao: "Códigos de confirmação são pessoais e podem permitir acesso à sua conta."
    },
    {
        pergunta: "3. Você encontra uma promoção muito barata em um site desconhecido. Qual atitude é mais segura?",
        alternativas: [
            "Comprar imediatamente",
            "Pesquisar a reputação da loja e conferir o endereço",
            "Informar seus dados para descobrir se é verdadeiro"
        ],
        correta: 1,
        explicacao: "Pesquise a loja, confira o domínio e procure canais oficiais antes de comprar."
    },
    {
        pergunta: "4. Um conhecido manda mensagem pedindo dinheiro com urgência. O que fazer?",
        alternativas: [
            "Transferir imediatamente",
            "Confirmar a solicitação por ligação ou outro canal",
            "Enviar seus dados bancários"
        ],
        correta: 1,
        explicacao: "Contas podem ser invadidas ou imitadas. Confirme a identidade da pessoa."
    },
    {
        pergunta: "5. Qual destas senhas é mais segura?",
        alternativas: [
            "12345678",
            "senha123",
            "Uma frase longa, única e difícil de adivinhar"
        ],
        correta: 2,
        explicacao: "Senhas longas e exclusivas dificultam tentativas de acesso indevido."
    },
    {
        pergunta: "6. O que é autenticação em dois fatores?",
        alternativas: [
            "Usar a mesma senha duas vezes",
            "Uma camada extra de confirmação de identidade",
            "Compartilhar a senha com alguém"
        ],
        correta: 1,
        explicacao: "Ela adiciona uma segunda etapa de verificação ao login."
    },
    {
        pergunta: "7. Você recebe um anexo inesperado de um desconhecido. O que fazer?",
        alternativas: [
            "Abrir para descobrir o conteúdo",
            "Encaminhar para seus contatos",
            "Não abrir e verificar a origem da mensagem"
        ],
        correta: 2,
        explicacao: "Anexos inesperados podem conter arquivos perigosos ou links fraudulentos."
    },
    {
        pergunta: "8. Como identificar um possível site falso?",
        alternativas: [
            "Conferir cuidadosamente o endereço e a identidade da empresa",
            "Confiar apenas no visual do site",
            "Acreditar em qualquer página com cadeado"
        ],
        correta: 0,
        explicacao: "Um visual profissional ou cadeado HTTPS não garante que uma loja seja legítima."
    },
    {
        pergunta: "9. Você percebe uma transferência que não reconhece. Qual é a primeira atitude?",
        alternativas: [
            "Ignorar e esperar",
            "Avisar imediatamente o banco pelos canais oficiais",
            "Publicar seus dados bancários na internet"
        ],
        correta: 1,
        explicacao: "Entre em contato rapidamente com o banco e pergunte quais medidas podem ser tomadas."
    },
    {
        pergunta: "10. Você suspeita que caiu em um golpe digital. O que fazer?",
        alternativas: [
            "Apagar todas as provas",
            "Continuar conversando com o suspeito",
            "Guardar evidências e procurar ajuda pelos canais oficiais"
        ],
        correta: 2,
        explicacao: "Preserve mensagens e comprovantes, proteja suas contas e procure orientação."
    }
];

let indice = 0;
let pontuacao = 0;
let respondido = false;

const perguntaElemento = document.getElementById("pergunta");
const alternativasElemento = document.getElementById("alternativas");
const resultadoElemento = document.getElementById("resultado");
const progressoElemento = document.getElementById("progresso");
const proximaBotao = document.getElementById("proxima");

function mostrarPergunta() {
    respondido = false;

    const atual = perguntas[indice];

    progressoElemento.textContent =
        `Pergunta ${indice + 1} de ${perguntas.length}`;

    perguntaElemento.textContent = atual.pergunta;
    resultadoElemento.textContent = "";
    proximaBotao.hidden = true;
    alternativasElemento.innerHTML = "";

    atual.alternativas.forEach((alternativa, i) => {
        const botao = document.createElement("button");

        botao.textContent = alternativa;

        botao.addEventListener("click", () => {
            verificarResposta(i);
        });

        alternativasElemento.appendChild(botao);
    });
}

function verificarResposta(escolha) {
    if (respondido) return;

    respondido = true;

    const atual = perguntas[indice];
    const botoes = alternativasElemento.querySelectorAll("button");

    if (escolha === atual.correta) {
        pontuacao++;

        resultadoElemento.textContent =
            "Resposta correta! " + atual.explicacao;

        resultadoElemento.style.color = "#4ade80";
    } else {
        resultadoElemento.textContent =
            "Resposta incorreta. " + atual.explicacao;

        resultadoElemento.style.color = "#f87171";
    }

    botoes.forEach(botao => {
        botao.disabled = true;
    });

    proximaBotao.hidden = false;

    proximaBotao.textContent =
        indice === perguntas.length - 1
            ? "Ver resultado"
            : "Próxima pergunta";
}

function proximaPergunta() {
    indice++;

    if (indice < perguntas.length) {
        mostrarPergunta();
    } else {
        mostrarResultadoFinal();
    }
}

function mostrarResultadoFinal() {
    progressoElemento.textContent = "Desafio concluído!";

    perguntaElemento.textContent =
        `Você acertou ${pontuacao} de ${perguntas.length} perguntas!`;

    alternativasElemento.innerHTML = "";

    let mensagem;

    if (pontuacao === 10) {
        mensagem = "Excelente! Você demonstrou ótimo conhecimento em defesa digital.";
    } else if (pontuacao >= 7) {
        mensagem = "Muito bem! Você conhece vários sinais de golpes digitais.";
    } else if (pontuacao >= 4) {
        mensagem = "Bom começo! Continue estudando para reconhecer mais ameaças.";
    } else {
        mensagem = "Continue aprendendo! Conhecimento é uma ferramenta importante de proteção.";
    }

    resultadoElemento.textContent = mensagem;

    proximaBotao.hidden = false;
    proximaBotao.textContent = "Refazer desafio";
    proximaBotao.onclick = reiniciarQuiz;
}

function reiniciarQuiz() {
    indice = 0;
    pontuacao = 0;
    proximaBotao.onclick = proximaPergunta;
    mostrarPergunta();
}

proximaBotao.addEventListener("click", proximaPergunta);

mostrarPergunta();
