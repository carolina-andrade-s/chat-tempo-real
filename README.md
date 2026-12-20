# 💬 Chat em Tempo Real

Chat em que várias pessoas conversam ao mesmo tempo. As mensagens chegam na hora para todos, sem recarregar a página.

## Tecnologias
Node.js · Express · WebSocket (`ws`) · HTML/JavaScript

## O que tem de interessante
- **REST + WebSocket juntos:** o histórico vem por REST ao abrir a página; as mensagens novas chegam pelo WebSocket
- **Mesma porta** para Express e WebSocket (um único servidor HTTP)
- **Validação no servidor:** ignora JSON inválido e limita o tamanho de nome e texto
- **Segurança no navegador:** mensagens exibidas com `textContent`, evitando injeção de HTML (XSS)

## Como rodar
```bash
npm install
npm start
```
Abra `http://localhost:3000` em duas abas e converse entre elas.

## Endpoints
| Tipo | Rota | O que faz |
| ---- | ---- | --------- |
| GET | `/api/mensagens` | Últimas 50 mensagens |
| WebSocket | `ws://localhost:3000` | Envia e recebe mensagens em tempo real |

## Próximos passos
- Salvar o histórico em banco de dados (MySQL)
- Mostrar quem está online
- Salas de conversa
