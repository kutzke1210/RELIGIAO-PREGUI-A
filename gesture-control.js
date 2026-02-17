// ===================================
// CONTROLE POR GESTOS - MEDIAPIPE HANDS
// ===================================

let hands = null;
let camera = null;
let isGestureControlActive = false;
let lastGestureTime = 0;
const GESTURE_DEBOUNCE_MS = 1000; // 1 segundo entre comandos
let gestureVideo = null;
let gestureCanvas = null;
let canvasCtx = null;

/**
 * Inicia o sistema de controle por gestos
 */
function startGestureControl() {
    console.log('🤚 Iniciando controle por gestos...');

    // Verificar se MediaPipe está disponível
    if (typeof Hands === 'undefined') {
        console.error('❌ MediaPipe Hands não está carregado');
        alert('Erro: Biblioteca MediaPipe não carregada. Verifique sua conexão com a internet.');
        return;
    }

    // Mostrar estado de "aguardando permissão"
    updateGestureIndicator('requesting');

    // Obter elementos
    gestureVideo = document.getElementById('gestureVideo');
    gestureCanvas = document.getElementById('gestureCanvas');
    canvasCtx = gestureCanvas.getContext('2d');

    // Configurar MediaPipe Hands
    hands = new Hands({
        locateFile: (file) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
        }
    });

    hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.7,
        minTrackingConfidence: 0.5
    });

    hands.onResults(onHandsResults);

    // Iniciar câmera
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({
            video: {
                width: 640,
                height: 480,
                facingMode: 'user'
            }
        })
            .then((stream) => {
                gestureVideo.srcObject = stream;
                gestureVideo.play();

                // Iniciar processamento
                camera = new Camera(gestureVideo, {
                    onFrame: async () => {
                        if (isGestureControlActive) {
                            await hands.send({ image: gestureVideo });
                        }
                    },
                    width: 640,
                    height: 480
                });

                camera.start();
                isGestureControlActive = true;
                updateGestureIndicator(true);
                console.log('✅ Controle por gestos ativado');
            })
            .catch((error) => {
                console.error('❌ Erro ao acessar câmera:', error);

                let errorMessage = 'Erro ao acessar a câmera. ';
                if (error.name === 'NotAllowedError') {
                    errorMessage += 'Permissão negada. Por favor, permita o acesso à câmera.';
                } else if (error.name === 'NotFoundError') {
                    errorMessage += 'Nenhuma câmera encontrada.';
                } else {
                    errorMessage += error.message;
                }

                alert(errorMessage);
                forceStopGestureControl();
            });
    } else {
        alert('Seu navegador não suporta acesso à câmera.');
        forceStopGestureControl();
    }
}

/**
 * Processa os resultados do MediaPipe Hands
 */
function onHandsResults(results) {
    if (!isGestureControlActive) return;

    // Desenhar no canvas (opcional, para debug)
    canvasCtx.save();
    canvasCtx.clearRect(0, 0, gestureCanvas.width, gestureCanvas.height);

    if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        const landmarks = results.multiHandLandmarks[0];

        // Detectar gesto
        const fingerCount = countFingers(landmarks);
        detectGesture(fingerCount);
    }

    canvasCtx.restore();
}

/**
 * Conta quantos dedos estão levantados
 * @param {Array} landmarks - Landmarks da mão do MediaPipe
 * @returns {number} Número de dedos levantados (0-5)
 */
function countFingers(landmarks) {
    let count = 0;

    // Índices dos landmarks das pontas dos dedos
    const fingerTips = [4, 8, 12, 16, 20]; // Polegar, Indicador, Médio, Anelar, Mínimo
    const fingerPips = [3, 6, 10, 14, 18]; // Articulações intermediárias

    // Polegar (lógica diferente - verifica horizontalmente)
    if (landmarks[fingerTips[0]].x < landmarks[fingerPips[0]].x) {
        count++;
    }

    // Outros dedos (verificar verticalmente)
    for (let i = 1; i < 5; i++) {
        if (landmarks[fingerTips[i]].y < landmarks[fingerPips[i]].y) {
            count++;
        }
    }

    return count;
}

/**
 * Detecta e executa o gesto baseado no número de dedos
 * @param {number} fingerCount - Número de dedos levantados
 */
function detectGesture(fingerCount) {
    const now = Date.now();
    if (now - lastGestureTime < GESTURE_DEBOUNCE_MS) {
        return; // Debounce ativo
    }

    let gestureExecuted = false;
    let gestureName = '';

    // Verificar qual tela está ativa
    const activeScreen = document.querySelector('.screen.active');
    if (!activeScreen) return;

    const screenId = activeScreen.id;

    // Lógica específica para tela de situações
    if (screenId === 'situationScreen') {
        switch (fingerCount) {
            case 0: // Punho fechado - Voltar (não faz nada na situação)
                // Não executar nada
                break;
            case 1: // 1 dedo - Escolha A
                if (typeof makeChoice === 'function') {
                    makeChoice('A');
                    gestureName = '☝️ Escolha A';
                    gestureExecuted = true;
                }
                break;
            case 2: // 2 dedos - Escolha B
                if (typeof makeChoice === 'function') {
                    makeChoice('B');
                    gestureName = '✌️ Escolha B';
                    gestureExecuted = true;
                }
                break;
            case 5: // Mão aberta - Não faz nada na situação
                // Não executar nada
                break;
        }
    } else {
        // Lógica para outras telas (navegação padrão)
        switch (fingerCount) {
            case 0: // Punho fechado - Voltar
                if (screenId === 'infoScreen' && typeof previousInfoPage === 'function') {
                    previousInfoPage();
                    gestureName = '👊 Voltar';
                    gestureExecuted = true;
                }
                break;
            case 5: // Mão aberta - Avançar
                if (screenId === 'infoScreen' && typeof nextInfoPage === 'function') {
                    nextInfoPage();
                    gestureName = '🖐️ Avançar';
                    gestureExecuted = true;
                } else if (screenId === 'consequenceScreen' && typeof nextSituation === 'function') {
                    nextSituation();
                    gestureName = '🖐️ Continuar';
                    gestureExecuted = true;
                }
                break;
        }
    }

    if (gestureExecuted) {
        lastGestureTime = now;
        showGestureFeedback(gestureName);
        console.log(`🤚 Gesto executado: ${gestureName}`);
    }
}

/**
 * Mostra feedback visual do gesto detectado
 * @param {string} gestureName - Nome do gesto para exibir
 */
function showGestureFeedback(gestureName) {
    const feedback = document.getElementById('gestureFeedback');
    if (feedback) {
        feedback.textContent = gestureName;
        feedback.classList.add('show');

        setTimeout(() => {
            feedback.classList.remove('show');
        }, 1500);
    }
}

/**
 * Para o controle por gestos de forma forçada
 */
function forceStopGestureControl() {
    isGestureControlActive = false;

    // Parar câmera
    if (gestureVideo && gestureVideo.srcObject) {
        const tracks = gestureVideo.srcObject.getTracks();
        tracks.forEach(track => track.stop());
        gestureVideo.srcObject = null;
    }

    // Parar MediaPipe
    if (camera) {
        camera.stop();
        camera = null;
    }

    if (hands) {
        hands.close();
        hands = null;
    }

    updateGestureIndicator(false);
    console.log('❌ Controle por gestos desativado completamente');
}

/**
 * Para o controle por gestos normalmente
 */
function stopGestureControl() {
    console.log('⏸️ Parando controle por gestos...');
    forceStopGestureControl();
}

/**
 * Alterna o estado do controle por gestos
 */
function toggleGestureControl() {
    console.log('🔄 Toggle controle por gestos. Estado atual:', isGestureControlActive);

    const indicator = document.getElementById('gestureIndicator');
    if (indicator.classList.contains('disabled')) {
        return;
    }

    indicator.classList.add('disabled');

    setTimeout(() => {
        if (isGestureControlActive) {
            stopGestureControl();
        } else {
            startGestureControl();
        }

        setTimeout(() => {
            indicator.classList.remove('disabled');
        }, 500);
    }, 100);
}

/**
 * Atualiza o indicador visual de gestos
 * @param {boolean|string} state - Estado do controle (true/false/'requesting')
 */
function updateGestureIndicator(state) {
    const indicator = document.getElementById('gestureIndicator');
    if (indicator) {
        if (state === 'requesting') {
            indicator.classList.remove('active');
            indicator.classList.add('requesting');
            indicator.title = 'Aguardando permissão da câmera...';
        } else if (state === true) {
            indicator.classList.remove('requesting');
            indicator.classList.add('active');
            indicator.title = 'Controle por gestos ativo - Clique para desativar';
        } else {
            indicator.classList.remove('active', 'requesting');
            indicator.title = 'Controle por gestos inativo - Clique para ativar';
        }
    }
}
