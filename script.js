const cenario = document.getElementById('cenario');
const camadaFundo = document.getElementById('camada-fundo');
const elDinamicos = document.getElementById('elementos-dinamicos');
const camadaClima = document.getElementById('camada-clima');
const zonaDanca = document.getElementById('zona-de-danca');
const titulo = document.getElementById('titulo');
const texto = document.getElementById('texto');
const metafora = document.getElementById('metafora');
const botoes = document.querySelectorAll('.btn-faixa');
let timeoutPreta;

const coresColetadas = new Set();

// --- DESCRIÇÕES TEÓRICAS APROFUNDADAS PARA ESTUDO ---
const dados = {
    white: {
        titulo: "⚪ Mukyu (Branca)",
        texto: "O estado de 'Mu' (Vazio). Representa a pureza do iniciante, o 'copo vazio' pronto para ser preenchido sem preconceitos. É a fase de observar, imitar e cultivar a humildade necessária para a longa jornada que se inicia.",
        metafora: "A imponente silhueta negra do Monte Fuji aguarda ao longe, um desafio silencioso sob a neve.",
        bg: "#90a4ae", corOrbe: "#ffffff", animOrbe: "suave", func: animarBranca
    },
    orange: {
        titulo: "🟠 10º e 9º Kyu (Laranja)",
        texto: "O elemento Terra. O foco é a estabilidade física e a conexão com o solo. O aluno deve construir bases (Dachi) sólidas e firmes. Sem raiz, não há crescimento. É o despertar para a estrutura corporal.",
        metafora: "O sol derrete a neve e revela a terra firme, onde a jornada realmente caminha.",
        bg: "linear-gradient(to bottom, #4facfe 0%, #00f2fe 100%)", bgColor: "#87CEEB", corOrbe: "#ff9800", animOrbe: "chao", func: animarLaranja
    },
    blue: {
        titulo: "🔵 8º e 7º Kyu (Azul)",
        texto: "Os elementos Água e Ar. Representa a fluidez e a adaptabilidade técnica. O aluno aprende a não colidir com a força bruta, mas a contorná-la, desenvolvendo controle muscular e flexibilidade mental para se adaptar ao oponente.",
        metafora: "A planta cresce em direção ao céu, flexível ao vento e nutrida pela água.",
        bg: "#2980b9", corOrbe: "#2196f3", animOrbe: "ceu", func: animarAzul
    },
    yellow: {
        titulo: "🟡 6º e 5º Kyu (Amarela)",
        texto: "O elemento Fogo. É a afirmação do espírito de luta (Kiai). O treinamento físico intenso gera calor, forjando a vontade e queimando o medo e a insegurança. O foco está no centro de energia (Tanden/Hara).",
        metafora: "O sol intenso fortalece a planta, endurecendo suas fibras através do calor.",
        bg: "#F79F1F", corOrbe: "#ffeb3b", animOrbe: "sol", func: animarAmarela
    },
    green: {
        titulo: "🟢 4º e 3º Kyu (Verde)",
        texto: "O despertar da Benevolência e da sensibilidade. Onde o sol (amarelo) encontra o céu (azul), surge a vida. O aluno desenvolve empatia e aprende a dosar sua força, equilibrando o poder destrutivo com a compaixão.",
        metafora: "A árvore frondosa oferece sombra e proteção, em harmonia com a natureza.",
        bg: "#1e8449", corOrbe: "#4caf50", animOrbe: "ceu",
        func: animarVerde
    },
    brown: {
        titulo: "🟤 2º e 1º Kyu (Marrom)",
        texto: "A Maturidade técnica e prática. Não há mais espaço para movimentos supérfluos. A técnica torna-se eficiente, direta e 'seca'. O corpo está resistente e o espírito inabalável, preparando-se para o teste definitivo.",
        metafora: "O tronco envelhecido e marcado pelo tempo, que suporta qualquer tempestade.",
        bg: "#3e2723", corOrbe: "#795548", animOrbe: "tronco", func: animarMarrom
    },
    black: {
        titulo: "⚫ 1º Dan (Preta - Shodan)",
        texto: "O Universo Infinito e o Recomeço. A união de todas as cores no Vazio. Não é o fim, mas o 'Shodan' (Primeiro Nível). O mestre compreende a vastidão do caminho e retorna à mentalidade de principiante (Shoshin).",
        metafora: "A fusão de todas as lições explode em um novo universo de conhecimento.",
        bg: "#000", func: animarPreta
    }
};

function adicionarOrbe(cor, tipoAnimacao) {
    if (coresColetadas.has(cor)) return;
    coresColetadas.add(cor);

    let orbe = document.createElement('div');
    orbe.className = 'orbe-coletado';
    orbe.style.background = cor;
    orbe.style.color = cor;

    let animacaoEntrada = '';
    switch(tipoAnimacao) {
        case 'chao': animacaoEntrada = 'entradaChao'; break;
        case 'ceu': animacaoEntrada = 'entradaCeu'; break;
        case 'sol': animacaoEntrada = 'entradaSol'; break;
        case 'tronco': animacaoEntrada = 'entradaTronco'; break;
        default: animacaoEntrada = 'entradaSuave';
    }

    orbe.style.animation = `${animacaoEntrada} 5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards, dançaAlegre 4s ease-in-out infinite alternate 5s`;
    
    zonaDanca.appendChild(orbe);
}

function mudarFase(cor) {
    clearTimeout(timeoutPreta);
    cenario.style.transition = "background 2.5s ease-in-out";
    const info = dados[cor];
    titulo.innerText = info.titulo; texto.innerText = info.texto; metafora.innerText = info.metafora;
    if(cor === 'white') {
        titulo.style.color = "#fff"; texto.style.color = "#eee"; metafora.style.color = "#ccc";
    } else {
        titulo.style.color = "#fff"; texto.style.color = "#eee"; metafora.style.color = "#b0bec5";
    }

    camadaFundo.innerHTML = ''; elDinamicos.innerHTML = ''; camadaClima.innerHTML = '';
    botoes.forEach(btn => btn.classList.remove('active'));
    document.querySelector(`.btn-${cor}`).classList.add('active');

    if (cor === 'black') {
        info.func();
    } else {
        if(info.bg.includes("gradient")) { cenario.style.background = info.bg; } else { cenario.style.background = info.bgColor || info.bg; }
        info.func();
        if (info.corOrbe && cor !== 'green') {
            adicionarOrbe(info.corOrbe, info.animOrbe);
        }
    }
}

// --- FUNÇÕES DE CENÁRIO ---
function criarChao(cor) { let chao = document.createElement('div'); chao.className = 'chao'; if(cor) chao.style.background = cor; elDinamicos.appendChild(chao); }
function criarNuvens(quantidade) { for(let i=0; i<quantidade; i++) { let nuvem = document.createElement('div'); nuvem.className = 'nuvem'; let w = Math.random() * 120 + 60; nuvem.style.width = w + 'px'; nuvem.style.height = (w/2.5) + 'px'; nuvem.style.top = Math.random() * 35 + '%'; nuvem.style.animationDuration = (Math.random() * 25 + 30) + 's'; nuvem.style.opacity = Math.random() * 0.3 + 0.2; camadaClima.appendChild(nuvem); } }

// --- ANIMAÇÕES ---
function animarBranca() {
    // FUJI SILHUETA PURA (Sem blur no JS, controlado pelo CSS)
    let container = document.createElement('div'); container.className = 'fuji-realista';
    let shape = document.createElement('div'); shape.className = 'fuji-shape';
    container.appendChild(shape); camadaFundo.appendChild(container);

    for(let i=0; i<80; i++) {
        let neve = document.createElement('div'); neve.className = 'neve-calma';
        neve.style.left = Math.random() * 100 + '%';
        neve.style.animation = `cairNeveCalma ${Math.random() * 4 + 3}s linear infinite`;
        neve.style.animationDelay = Math.random() * 2 + 's';
        camadaClima.appendChild(neve);
    }
    adicionarOrbe(dados.white.corOrbe, dados.white.animOrbe);
}
function animarLaranja() { let sol = document.createElement('div'); sol.className = 'sol-nascente'; let raios = document.createElement('div'); raios.className = 'raios'; sol.appendChild(raios); camadaFundo.appendChild(sol); criarChao(); criarNuvens(3); for(let i=0; i<3; i++) { let passaro = document.createElement('div'); passaro.className = 'passaro'; passaro.style.top = (10 + i*5) + '%'; passaro.style.animationDelay = i + 's'; camadaClima.appendChild(passaro); } }
function animarAzul() { criarChao(); criarNuvens(5); let planta = document.createElement('div'); planta.className = 'planta-azul'; let f1 = document.createElement('div'); f1.className = 'folha-azul'; f1.style.top = '20%'; let f2 = document.createElement('div'); f2.className = 'folha-azul'; f2.style.top = '50%'; f2.style.transform = 'scaleX(-1)'; planta.appendChild(f1); planta.appendChild(f2); elDinamicos.appendChild(planta); }
function animarAmarela() { criarChao('linear-gradient(to top, #4e342e, #8d6e63)'); let sol = document.createElement('div'); sol.className = 'sol-forte'; camadaFundo.appendChild(sol); criarNuvens(4); let planta = document.createElement('div'); planta.className = 'planta-azul'; planta.style.background = '#9ccc65'; let f1 = document.createElement('div'); f1.className = 'folha-azul'; f1.style.background = '#aed581'; f1.style.top = '20%'; let f2 = document.createElement('div'); f2.className = 'folha-azul'; f2.style.background = '#aed581'; f2.style.top = '50%'; f2.style.transform = 'scaleX(-1)'; planta.appendChild(f1); planta.appendChild(f2); planta.style.height = '200px'; planta.style.animation = 'none'; elDinamicos.appendChild(planta); }

function animarVerde() {
    criarChao('linear-gradient(to top, #1b5e20, #2e7d32)'); criarNuvens(3); let tronco = document.createElement('div'); tronco.className = 'arvore-tronco'; let copa = document.createElement('div'); copa.className = 'copa'; tronco.appendChild(copa); elDinamicos.appendChild(tronco);
    for(let i=0; i<15; i++) { let folha = document.createElement('div'); folha.className = 'folha-caindo'; folha.style.left = Math.random() * 100 + '%'; folha.style.animationDuration = (Math.random() * 4 + 2) + 's'; folha.style.animationDelay = Math.random() * 1 + 's'; camadaClima.appendChild(folha); }
    setTimeout(() => { adicionarOrbe(dados.green.corOrbe, dados.green.animOrbe); }, 2000);
}

function animarMarrom() { criarChao('linear-gradient(to top, #1a120b, #3e2723)'); let tronco = document.createElement('div'); tronco.className = 'tronco-velho'; for(let i=0; i<5; i++) { let rachadura = document.createElement('div'); rachadura.className = 'rachadura'; rachadura.style.top = Math.random()*80 + '%'; rachadura.style.transform = `rotate(${Math.random()*10-5}deg)`; tronco.appendChild(rachadura); } for(let i=0; i<8; i++) { let musgo = document.createElement('div'); musgo.className = 'musgo'; musgo.style.top = Math.random()*90 + '%'; musgo.style.left = Math.random()*80 + '%'; tronco.appendChild(musgo); } elDinamicos.appendChild(tronco); for(let i=0; i<20; i++) { let poeira = document.createElement('div'); poeira.className = 'poeira'; poeira.style.left = (40 + Math.random() * 20) + '%'; poeira.style.bottom = '15%'; poeira.style.animationDelay = Math.random() * 2 + 's'; camadaClima.appendChild(poeira); } }

// --- ANIMAÇÃO FINAL (3 SEGUNDOS + EXPLOSÃO) ---
function animarPreta() {
    const orbes = document.querySelectorAll('.orbe-coletado');
    let delayTotal = 0;
    const delayEntreOrbes = 300;

    orbes.forEach((orbe, index) => {
        orbe.style.animation = 'none';
        const rect = orbe.getBoundingClientRect();
        orbe.style.position = 'fixed';
        orbe.style.top = rect.top + 'px';
        orbe.style.left = rect.left + 'px';
        orbe.style.margin = 0;
        
        setTimeout(() => {
            orbe.style.top = '50%';
            orbe.style.left = '50%';
            orbe.style.transform = 'translate(-50%, -50%) scale(2)';
            orbe.style.zIndex = '999';
            orbe.style.boxShadow = `0 0 50px ${orbe.style.background}`;
            orbe.style.transition = 'all 0.8s cubic-bezier(0.6, -0.28, 0.735, 0.045)';
        }, index * delayEntreOrbes);
        
        delayTotal = (index + 1) * delayEntreOrbes;
    });

    // Espera 3 Segundos exatos para a EXPLOSÃO FINAL
    timeoutPreta = setTimeout(() => {
        zonaDanca.innerHTML = ''; 
        coresColetadas.clear();

        let explosion = document.createElement('div');
        explosion.className = 'big-bang-explosion';
        document.body.appendChild(explosion);

        setTimeout(() => {
            explosion.remove();
            cenario.style.background = "#000";
            let nebulosa = document.createElement('div'); nebulosa.className = 'nebulosa'; camadaFundo.appendChild(nebulosa);
            for(let i=0; i<150; i++) {
                let estrela = document.createElement('div'); estrela.className = 'estrela-preta';
                let size = Math.random() * 3 + 1; estrela.style.width = size + 'px'; estrela.style.height = size + 'px';
                estrela.style.left = Math.random() * 100 + '%'; estrela.style.top = Math.random() * 100 + '%';
                estrela.style.animationDelay = Math.random() + 's'; camadaFundo.appendChild(estrela);
            }
        }, 1000);

    }, 3000);
}

mudarFase('white');