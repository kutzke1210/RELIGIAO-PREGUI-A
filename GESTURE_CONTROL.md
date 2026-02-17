# Sistema de Controle por Gestos 🤚

## 📹 Como Usar

### Ativar o Controle por Gestos
1. Clique no ícone da mão no canto superior direito
2. Permita o acesso à câmera quando solicitado
3. O ícone ficará roxo e pulsando quando ativo
4. Posicione sua mão na frente da câmera

### Gestos Disponíveis

#### 👊 Mão Fechada (0 dedos)
**Ação:** Voltar
- Volta para a página/pergunta anterior
- Funciona na tela informativa e no quiz

#### ☝️ 1 Dedo Levantado
**Ação:** Selecionar Alternativa A
- Apenas no quiz
- Marca a opção A da pergunta atual

#### ✌️ 2 Dedos Levantados
**Ação:** Selecionar Alternativa B
- Apenas no quiz
- Marca a opção B da pergunta atual

#### 🤟 3 Dedos Levantados
**Ação:** Selecionar Alternativa C
- Apenas no quiz
- Marca a opção C da pergunta atual

#### 🖖 4 Dedos Levantados
**Ação:** Selecionar Alternativa D
- Apenas no quiz
- Marca a opção D da pergunta atual

#### 🖐️ Mão Aberta (5 dedos)
**Ação:** Avançar
- Avança para a próxima página/pergunta
- Na tela inicial: inicia a jornada
- Na tela informativa: próximo parágrafo
- No quiz: próxima pergunta

### Desativar
- Clique novamente no ícone da mão

## 🎯 Funcionamento

### Tecnologia
- **MediaPipe Hands**: Biblioteca do Google para detecção de mãos
- **Detecção em Tempo Real**: Processa vídeo da webcam continuamente
- **Contagem de Dedos**: Analisa landmarks da mão para contar dedos levantados

### Sistema de Debounce
- **Intervalo mínimo**: 1 segundo entre comandos
- **Previne**: Múltiplos disparos acidentais
- **Feedback visual**: Mostra o gesto detectado

### Compatibilidade
- **Funciona melhor em**: Google Chrome
- **Navegadores suportados**: Chrome, Edge, Safari (com limitações)
- **Fallback**: Se a câmera não estiver disponível, botões e voz continuam funcionando

### Inteligência de Contexto
O sistema detecta automaticamente em qual tela você está:
- **Tela de Boas-vindas**: Mão aberta inicia a jornada
- **Tela Informativa**: Navega entre parágrafos
- **Quiz**: Navega entre perguntas E seleciona alternativas

## 🔒 Privacidade

- O processamento é feito localmente no navegador
- Nenhum vídeo é enviado para servidores externos
- A câmera só está ativa quando você permitir
- Você pode desativar a qualquer momento

## 💡 Dicas para Melhor Reconhecimento

1. **Iluminação**: Use ambiente bem iluminado
2. **Distância**: Mantenha a mão a 30-50cm da câmera
3. **Posição**: Mostre a palma da mão para a câmera
4. **Clareza**: Faça gestos claros e distintos
5. **Aguarde**: Espere 1 segundo entre gestos
6. **Feedback**: Observe o texto que aparece abaixo do ícone

## 🛠️ Tecnologia

- **API**: MediaPipe Hands (Google)
- **Captura**: getUserMedia API
- **Processamento**: Detecção de landmarks em tempo real
- **Debounce**: 1000ms entre comandos
- **Landmarks**: 21 pontos de referência por mão

## 🎨 Indicadores Visuais

### Estados do Ícone
- **Cinza**: Inativo
- **Amarelo pulsando**: Aguardando permissão da câmera
- **Roxo pulsando**: Ativo e detectando gestos

### Feedback de Gesto
- Aparece abaixo do ícone
- Mostra o gesto detectado
- Desaparece após 1.5 segundos

## 🔧 Integração

O sistema de gestos:
- ✅ Reutiliza funções existentes (`nextInfoPage()`, `previousInfoPage()`, etc.)
- ✅ Não interfere com botões ou controle por voz
- ✅ Funciona em paralelo com outros métodos de controle
- ✅ Mantém toda a lógica de navegação centralizada

## 🚀 Comandos Rápidos

| Gesto | Dedos | Ação | Contexto |
|-------|-------|------|----------|
| 👊 | 0 | Voltar | Info/Quiz |
| ☝️ | 1 | Alternativa A | Quiz |
| ✌️ | 2 | Alternativa B | Quiz |
| 🤟 | 3 | Alternativa C | Quiz |
| 🖖 | 4 | Alternativa D | Quiz |
| 🖐️ | 5 | Avançar | Todas |
