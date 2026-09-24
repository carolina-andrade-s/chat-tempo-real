// Servidor HTTP (Express) + WebSocket (ws) na mesma porta
const express = require('express');
const http = require('http');
const path = require('path');
const { WebSocketServer } = require('ws');

const app = express();
const PORTA = process.env.PORT || 3000;
const LIMITE_HISTORICO = 50;
const historico = [];

// Serve a página do chat (pasta public)
app.use(express.static(path.join(__dirname, '..', 'public')));

// Rota REST: devolve as últimas mensagens para quem acabou de entrar
app.get('/api/mensagens', (req, res) => res.json(historico));

const servidor = http.createServer(app);
const wss = new WebSocketServer({ server: servidor });

// Envia uma mensagem para todos os usuários conectados
function transmitir(mensagem) {
  const texto = JSON.stringify(mensagem);
  for (const cliente of wss.clients) {
    if (cliente.readyState === cliente.OPEN) cliente.send(texto);
  }
}

wss.on('connection', (socket) => {
  socket.on('message', (dados) => {
    let recebida;
    try {
      recebida = JSON.parse(dados);
    } catch {
      return; // ignora o que não for JSON válido
    }
    if (!recebida.nome || !recebida.texto) return;

    const mensagem = {
      nome: String(recebida.nome).slice(0, 30),
      texto: String(recebida.texto).slice(0, 500),
      enviadaEm: new Date().toISOString(),
    };

    historico.push(mensagem);
    if (historico.length > LIMITE_HISTORICO) historico.shift();

    transmitir(mensagem);
  });
});

servidor.listen(PORTA, () => {
  console.log(`Chat rodando em http://localhost:${PORTA}`);
});
