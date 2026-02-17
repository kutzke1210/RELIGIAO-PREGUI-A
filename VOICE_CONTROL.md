# Sistema de Controle por Voz

## 📣 Como Usar

### Ativar o Controle por Voz
1. Clique no ícone do microfone no canto superior direito
2. Permita o acesso ao microfone quando solicitado
3. O ícone ficará azul e pulsando quando ativo

### Comandos Disponíveis

#### 🚀 Iniciar a Jornada (Tela Inicial)
- "iniciar jornada"
- "iniciar apresentação"
- "iniciar"
- "começar"

#### ✨ Começar Experiência (Última página informativa)
- "começar experiência"
- "começar"
- "experiência"

#### ➡️ Avançar (Navegar para frente)
- "avançar" / "avancar"
- "próximo" / "proximo"
- "próxima" / "proxima"
- "continuar"
- "prosseguir"
- "seguir"
- "próxima questão"
- "ir para frente"

#### ⬅️ Voltar (Navegar para trás)
- "voltar"
- "anterior"
- "retroceder"
- "voltar slide"
- "voltar questão"

#### 🎯 Selecionar Alternativas no Quiz

**Por Letra (A, B, C, D):**
- "alternativa A" / "B" / "C" / "D"
- "opção A" / "B" / "C" / "D"
- "letra A" / "B" / "C" / "D"
- "resposta A" / "B" / "C" / "D"
- "marcar A" / "B" / "C" / "D"
- "selecionar A" / "B" / "C" / "D"
- Apenas: "A" / "B" / "C" / "D"

**Por Ordem (1ª, 2ª, 3ª, 4ª):**
- "primeira opção" / "primeira alternativa"
- "segunda opção" / "segunda alternativa"
- "terceira opção" / "terceira alternativa"
- "quarta opção" / "quarta alternativa"

**Por Número:**
- "opção um" / "dois" / "três" / "quatro"
- "número um" / "dois" / "três" / "quatro"
- "alternativa um" / "dois" / "três" / "quatro"
- "1" / "2" / "3" / "4"

#### ⚙️ Controles Adicionais
- "parar" / "pausar" → Desativa o controle por voz
- "reiniciar" → Volta à tela inicial

### Desativar
- Clique novamente no ícone do microfone
- Diga "parar" ou "pausar"

## 🎯 Funcionamento

### Reconhecimento Contínuo
O sistema está sempre ouvindo quando ativado, processando comandos em português do Brasil (pt-BR).

### Compatibilidade
- **Funciona melhor em**: Google Chrome
- **Navegadores suportados**: Chrome, Edge, Safari (com limitações)
- **Fallback**: Se o navegador não suportar, os botões continuam funcionando normalmente

### Inteligência de Contexto
O sistema detecta automaticamente em qual tela você está:
- **Tela de Boas-vindas**: Aguarda "iniciar jornada"
- **Tela Informativa**: Navega entre os parágrafos
- **Quiz**: Navega entre perguntas e seleciona alternativas

### Tratamento de Erros
- Se a permissão for negada, o sistema desativa automaticamente
- Se houver erro de reconhecimento, tenta reiniciar
- Os botões sempre funcionam, independente do estado do microfone

## 🔒 Privacidade

- O reconhecimento é feito localmente pelo navegador
- Nenhum áudio é enviado para servidores externos
- O microfone só está ativo quando você permitir

## 💡 Dicas

1. **Fale claramente**: Pronuncie os comandos de forma nítida
2. **Aguarde um momento**: O reconhecimento pode levar 1-2 segundos
3. **Use variações**: Experimente diferentes formas de dizer o mesmo comando
4. **Verifique o indicador**: Quando azul e pulsando, está ouvindo
5. **Use os botões**: Se o comando de voz não funcionar, use os botões normalmente

## 🛠️ Tecnologia

- **API**: Web Speech API (SpeechRecognition)
- **Idioma**: Português do Brasil (pt-BR)
- **Modo**: Reconhecimento contínuo
- **Normalização**: Aceita comandos com ou sem acentos
