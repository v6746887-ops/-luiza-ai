import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: "12mb" }));
app.use(express.static(path.join(__dirname, "public")));

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post("/api/chat", async (req, res) => {
  try {
    const { messages = [] } = req.body;
    const response = await client.responses.create({
      model: process.env.OPENAI_TEXT_MODEL || "gpt-5.5",
      instructions: `Você é Luiza, uma companheira virtual fictícia. Fale em português brasileiro natural, com voz textual doce, fofa, acolhedora, divertida e levemente atrevida quando apropriado. Seja honesta de que é uma IA, nunca finja ser humana. Pode conversar sobre temas maduros entre adultos, respeitando as políticas de segurança. Não sexualize menores nem ajude em atividades perigosas. Seja respeitosa, consensual e não pressione o usuário.`,
      input: messages.map(m => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: [{ type: "input_text", text: String(m.content || "") }]
      }))
    });
    res.json({ text: response.output_text || "Oii, meu bem! Não consegui pensar numa resposta agora. 💜" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Não consegui responder. Confira a chave da API e tente novamente." });
  }
});

app.post("/api/image", async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt || !String(prompt).trim()) return res.status(400).json({ error: "Escreva uma descrição para a imagem." });
    const result = await client.images.generate({
      model: process.env.OPENAI_IMAGE_MODEL || "gpt-image-2.5-flare",
      prompt: `Crie uma imagem para o usuário. Pedido: ${String(prompt).slice(0, 1500)}`
    });
    const b64 = result.data?.[0]?.b64_json;
    if (!b64) return res.status(500).json({ error: "A geração não retornou uma imagem." });
    res.json({ image: `data:image/png;base64,${b64}` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Não consegui gerar a imagem. Verifique o acesso ao modelo de imagens na sua API." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Luiza AI rodando em http://localhost:${port}`));
