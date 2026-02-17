// ===================================
// DADOS DAS SITUAÇÕES
// ===================================
const situations = [
    {
        title: "📚 Estudos",
        description: "Você tem uma prova importante amanhã sobre um conteúdo que ainda não estudou.",
        choiceA: {
            text: "Estudar agora e se preparar adequadamente",
            consequence: {
                icon: "✅",
                title: "Decisão Responsável!",
                description: "Você dedicou seu tempo aos estudos e se preparou bem para a prova.",
                explanation: "Ao escolher estudar, você investiu no seu futuro. Essa disciplina traz resultados positivos não só nas notas, mas também no desenvolvimento de bons hábitos.",
                type: "positive",
                responsibilityChange: 15,
                negligenceChange: -15
            }
        },
        choiceB: {
            text: "Deixar para estudar depois (ou não estudar)",
            consequence: {
                icon: "⚠️",
                title: "Consequência da Procrastinação",
                description: "Você não se preparou e teve dificuldades durante a prova.",
                explanation: "A preguiça de estudar hoje resultou em ansiedade amanhã e possíveis notas baixas. Pequenas escolhas de adiar responsabilidades podem criar grandes problemas.",
                type: "negative",
                responsibilityChange: -15,
                negligenceChange: 15
            }
        }
    },
    {
        title: "👨‍👩‍👧 Família",
        description: "Sua mãe pediu ajuda para organizar a casa, mas você está confortável no sofá.",
        choiceA: {
            text: "Ajudar sua família com as tarefas",
            consequence: {
                icon: "❤️",
                title: "Apoio Familiar!",
                description: "Você ajudou sua família e fortaleceu os laços familiares.",
                explanation: "Contribuir em casa demonstra respeito e gratidão. Essas atitudes criam um ambiente harmonioso e ensinam responsabilidade compartilhada.",
                type: "positive",
                responsibilityChange: 12,
                negligenceChange: -12
            }
        },
        choiceB: {
            text: "Ignorar o pedido e continuar descansando",
            consequence: {
                icon: "😔",
                title: "Oportunidade Perdida",
                description: "Sua família ficou sobrecarregada e um pouco desapontada.",
                explanation: "Não ajudar quando solicitado gera frustração nos outros e enfraquece relacionamentos. O descanso é importante, mas não deve ser desculpa para ignorar responsabilidades.",
                type: "negative",
                responsibilityChange: -12,
                negligenceChange: 12
            }
        }
    },
    {
        title: "🤝 Comunidade",
        description: "Seu grupo de trabalho escolar está se reunindo para finalizar um projeto importante, mas você está cansado.",
        choiceA: {
            text: "Participar da reunião e contribuir",
            consequence: {
                icon: "🌟",
                title: "Trabalho em Equipe!",
                description: "Sua presença e contribuição foram essenciais para o sucesso do projeto.",
                explanation: "Cumprir compromissos com seu grupo demonstra confiabilidade. Isso constrói sua reputação e fortalece amizades. As pessoas valorizam quem é confiável.",
                type: "positive",
                responsibilityChange: 13,
                negligenceChange: -13
            }
        },
        choiceB: {
            text: "Não comparecer e deixar o grupo sem você",
            consequence: {
                icon: "💔",
                title: "Confiança Quebrada",
                description: "O grupo teve que trabalhar mais sem você e sua reputação foi prejudicada.",
                explanation: "Faltar sem aviso prévio prejudica seus colegas que contavam com você. Isso destrói confiança e pode afetar relações futuras, tanto pessoais quanto profissionais.",
                type: "negative",
                responsibilityChange: -13,
                negligenceChange: 13
            }
        }
    },
    {
        title: "💭 Vida Pessoal",
        description: "Você estabeleceu uma meta de exercitar-se hoje, mas está sem vontade.",
        choiceA: {
            text: "Cumprir sua meta e se exercitar",
            consequence: {
                icon: "💪",
                title: "Disciplina Pessoal!",
                description: "Você manteve seu compromisso consigo mesmo e se sentiu melhor depois.",
                explanation: "Honrar compromissos pessoais fortalece autodisciplina e autoestima. Mesmo quando não há vontade, completar tarefas gera satisfação e constrói caráter.",
                type: "positive",
                responsibilityChange: 10,
                negligenceChange: -10
            }
        },
        choiceB: {
            text: "Desistir da meta por hoje",
            consequence: {
                icon: "😞",
                title: "Meta Abandonada",
                description: "Você quebrou seu compromisso consigo mesmo e se sentiu frustrado.",
                explanation: "Ceder à preguiça enfraquece a força de vontade. Cada vez que desistimos de nossas metas, fica mais fácil desistir da próxima vez, criando um ciclo negativo.",
                type: "negative",
                responsibilityChange: -10,
                negligenceChange: 10
            }
        }
    }
];

// ===================================
// RESPOSTAS DO QUIZ
// ===================================
const quizAnswers = {
    q1: 'B', // Falta de disposição para cumprir responsabilidades
    q2: 'C', // Necessário para a saúde
    q3: 'D', // Atrasos e perda de oportunidades
    q4: 'B', // Garante convivência harmoniosa
    q5: 'B'  // Disciplina e compromisso
};

// ===================================
// ESTADO DA APLICAÇÃO
// ===================================
let currentSituation = 0;
let responsibilityScore = 50;
let negligenceScore = 50;
let responsibleChoices = 0;
let negligentChoices = 0;
let userChoices = [];
let quizScore = 0;

// ===================================
// GERENCIAMENTO DE TELAS
// ===================================
function showScreen(screenId) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');

    // Mostrar indicadores apenas nas telas de situação e consequência
    const indicators = document.getElementById('indicators');
    if (screenId === 'situationScreen' || screenId === 'consequenceScreen') {
        indicators.classList.add('active');
    } else if (screenId === 'welcomeScreen') {
        indicators.classList.remove('active');
    }
}

// ===================================
// PARTICLES BACKGROUND
// ===================================
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particlesContainer.appendChild(particle);
    }
}

// ===================================
// ATUALIZAR INDICADORES
// ===================================
function updateIndicators(animate = false) {
    const responsibilityBar = document.getElementById('responsibilityBar');
    const negligenceBar = document.getElementById('negligenceBar');
    const responsibilityValue = document.getElementById('responsibilityValue');
    const negligenceValue = document.getElementById('negligenceValue');

    responsibilityBar.style.width = responsibilityScore + '%';
    negligenceBar.style.width = negligenceScore + '%';
    responsibilityValue.textContent = Math.round(responsibilityScore) + '%';
    negligenceValue.textContent = Math.round(negligenceScore) + '%';

    if (animate) {
        const container = document.querySelector('.consequence-container');
        if (userChoices[userChoices.length - 1].type === 'positive') {
            container.classList.add('positive-effect');
            setTimeout(() => container.classList.remove('positive-effect'), 1000);
        } else {
            container.classList.add('negative-effect');
            setTimeout(() => container.classList.remove('negative-effect'), 1000);
        }
    }
}

// ===================================
// PAGINAÇÃO DA TELA INFORMATIVA
// ===================================
let currentInfoPageNum = 1;
const totalInfoPages = 6;

function showInfoScreen() {
    currentInfoPageNum = 1;
    updateInfoPage();
    showScreen('infoScreen');
}

function updateInfoPage() {
    // Hide all pages
    document.querySelectorAll('.info-page').forEach(page => {
        page.classList.remove('active');
    });

    // Show current page
    document.querySelector(`.info-page[data-page="${currentInfoPageNum}"]`).classList.add('active');

    // Update page indicator
    document.getElementById('currentInfoPage').textContent = currentInfoPageNum;
    document.getElementById('totalInfoPages').textContent = totalInfoPages;

    // Update button states
    const prevBtn = document.getElementById('infoPrevBtn');
    const nextBtn = document.getElementById('infoNextBtn');

    prevBtn.disabled = currentInfoPageNum === 1;

    // Last page shows "Começar Experiência" instead of next
    if (currentInfoPageNum === totalInfoPages) {
        nextBtn.innerHTML = '<span class="btn-text">Começar Experiência →</span>';
        nextBtn.onclick = startJourney;
    } else {
        nextBtn.innerHTML = '<span class="btn-text">Próximo →</span>';
        nextBtn.onclick = nextInfoPage;
    }
}

function nextInfoPage() {
    if (currentInfoPageNum < totalInfoPages) {
        currentInfoPageNum++;
        updateInfoPage();
    } else if (currentInfoPageNum === totalInfoPages) {
        // Na última página, iniciar a jornada
        startJourney();
    }
}

function previousInfoPage() {
    if (currentInfoPageNum > 1) {
        currentInfoPageNum--;
        updateInfoPage();
    }
}


// ===================================
// MOSTRAR TELA INFORMATIVA
// ===================================
function showInfoScreen() {
    currentInfoPageNum = 1;
    updateInfoPage();
    showScreen('infoScreen');
}

// ===================================
// INICIAR JORNADA
// ===================================
function startJourney() {
    currentSituation = 0;
    responsibilityScore = 50;
    negligenceScore = 50;
    responsibleChoices = 0;
    negligentChoices = 0;
    userChoices = [];

    loadSituation();
    showScreen('situationScreen');
}

// ===================================
// CARREGAR SITUAÇÃO
// ===================================
function loadSituation() {
    if (currentSituation >= situations.length) {
        showFinalScreen();
        return;
    }

    const situation = situations[currentSituation];

    document.getElementById('situationNumber').textContent = `Situação ${currentSituation + 1}`;
    document.getElementById('situationTitle').textContent = situation.title;
    document.getElementById('situationDescription').textContent = situation.description;
    document.getElementById('choiceAText').textContent = situation.choiceA.text;
    document.getElementById('choiceBText').textContent = situation.choiceB.text;

    updateIndicators();
}

// ===================================
// FAZER ESCOLHA
// ===================================
function makeChoice(choice) {
    const situation = situations[currentSituation];
    const selectedChoice = choice === 'A' ? situation.choiceA : situation.choiceB;
    const consequence = selectedChoice.consequence;

    // Salvar escolha
    userChoices.push({
        situationIndex: currentSituation,
        choice: choice,
        type: consequence.type
    });

    // Atualizar scores
    responsibilityScore += consequence.responsibilityChange;
    negligenceScore += consequence.negligenceChange;

    // Garantir que os valores estejam entre 0 e 100
    responsibilityScore = Math.max(0, Math.min(100, responsibilityScore));
    negligenceScore = Math.max(0, Math.min(100, negligenceScore));

    // Contar escolhas
    if (consequence.type === 'positive') {
        responsibleChoices++;
    } else {
        negligentChoices++;
    }

    // Mostrar consequência
    showConsequence(consequence);
}

// ===================================
// MOSTRAR CONSEQUÊNCIA
// ===================================
function showConsequence(consequence) {
    document.getElementById('consequenceIcon').textContent = consequence.icon;
    document.getElementById('consequenceTitle').textContent = consequence.title;
    document.getElementById('consequenceDescription').textContent = consequence.description;
    document.getElementById('consequenceExplanation').innerHTML = `
        <h3>💡 Reflexão Moral</h3>
        <p>${consequence.explanation}</p>
    `;

    showScreen('consequenceScreen');
    updateIndicators(true);
}

// ===================================
// PRÓXIMA SITUAÇÃO
// ===================================
function nextSituation() {
    currentSituation++;

    if (currentSituation < situations.length) {
        loadSituation();
        showScreen('situationScreen');
    } else {
        showFinalScreen();
    }
}

// ===================================
// TELA FINAL
// ===================================
function showFinalScreen() {
    showScreen('finalScreen');

    // Ocultar indicadores
    document.getElementById('indicators').classList.remove('active');

    // Determinar mensagem baseada nas escolhas
    let message = '';
    let subtitle = '';

    const responsiblePercentage = (responsibleChoices / situations.length) * 100;

    if (responsiblePercentage >= 80) {
        subtitle = '🌟 Excelente Jornada!';
        message = 'Você demonstrou grande responsabilidade em suas escolhas. Continue assim, pois pequenas ações diárias constroem um futuro sólido.';
    } else if (responsiblePercentage >= 50) {
        subtitle = '👍 Bom Trabalho!';
        message = 'Você fez escolhas equilibradas. Continue refletindo sobre suas decisões e busque sempre o crescimento pessoal.';
    } else {
        subtitle = '⚠️ Atenção Necessária';
        message = 'Suas escolhas mostraram tendência à negligência. Lembre-se: cada decisão tem consequências. Reflita sobre como pode melhorar.';
    }

    document.getElementById('finalSubtitle').textContent = subtitle;
    document.getElementById('finalMessage').textContent = message;
    document.getElementById('responsibleChoices').textContent = responsibleChoices;
    document.getElementById('negligentChoices').textContent = negligentChoices;
}

// ===================================
// RECOMEÇAR
// ===================================
function restart() {
    showScreen('welcomeScreen');
}

// ===================================
// INICIALIZAÇÃO
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    updateIndicators();
});
