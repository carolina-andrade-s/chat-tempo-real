# Chat em tempo real — Node.js + WebSocket

Chat simples em que várias pessoas conversam ao mesmo tempo. As mensagens chegam na hora para todos, sem precisar recarregar a página.

## Como rodar

```
npm install
npm start
```

Abra `http://localhost:3000` em duas abas do navegador e converse entre elas.

## Endpoints

| Tipo      | Rota             | O que faz                               |
| --------- | ---------------- | --------------------------------------- |
| GET       | `/api/mensagens` | Retorna as últimas 50 mensagens (REST)  |
| WebSocket | `ws://localhost:3000` | Envia e recebe mensagens em tempo real |

## Como o projeto foi pensado

- **REST e WebSocket juntos:** o histórico é buscado uma vez pela rota REST quando a página abre. Depois disso, as mensagens novas chegam pelo WebSocket, que mantém a conexão aberta.
- **Mesma porta:** o Express e o WebSocket usam o mesmo servidor HTTP.
- **Validação:** o servidor ignora mensagens que não sejam JSON válido e limita o tamanho do nome e do texto.
- **Segurança no navegador:** as mensagens são exibidas com `textContent`, o que impede a injeção de HTML.
- **Histórico em memória:** guarda só as últimas 50 mensagens e é apagado quando o servidor reinicia.

## Próximos passos

- Salvar o histórico em um banco de dados (MySQL).
- Mostrar quem está online.
- Criar salas de conversa.
