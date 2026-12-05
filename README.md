# Luiza AI

Protótipo web responsivo da Luiza AI, com chat, geração de imagens e voz do navegador.

## Requisitos
- Node.js 20 ou superior
- Uma chave da API da OpenAI com faturamento/créditos e acesso aos modelos necessários

## Como iniciar
1. Extraia a pasta.
2. Copie `.env.example` para `.env` e coloque sua chave em `OPENAI_API_KEY`.
3. No terminal, dentro da pasta, execute `npm install`.
4. Execute `npm start`.
5. Abra `http://localhost:3000`.

## Importante
- Nunca coloque a chave da API no HTML ou compartilhe o arquivo `.env`.
- O modelo de texto e o modelo de imagem podem precisar ser ajustados conforme os modelos disponíveis na sua conta de API.
- O site não inclui análise de imagens enviadas no chat ainda; o botão mostra uma prévia e avisa que a integração multimodal precisa ser habilitada.
- A voz usa os recursos de fala/reconhecimento do navegador; a voz feminina exata depende das vozes instaladas no aparelho.
- O site não é literalmente sem restrições. O serviço de IA continua sujeito às políticas aplicáveis.
- A API é cobrada separadamente da assinatura do ChatGPT.
