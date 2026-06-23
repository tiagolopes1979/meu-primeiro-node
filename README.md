# Meu Primeiro Node.js 🚀

API REST básica de tarefas (to-do list) construída com Node.js e Express — projeto de aprendizado.

![Node.js](https://img.shields.io/badge/Node.js-24-5FA04E?logo=node.js)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express)
![Licença](https://img.shields.io/badge/licença-MIT-green)

## ✨ Rotas

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/tarefas` | Listar todas as tarefas |
| `POST` | `/tarefas` | Criar nova tarefa |
| `PUT` | `/tarefas/:id` | Atualizar tarefa |
| `DELETE` | `/tarefas/:id` | Deletar tarefa |

## 🚀 Como rodar

```bash
npm install
npm start
# http://localhost:3000
```

## 📦 Stack

- **Node.js** com módulo ES (`"type": "module"`)
- **Express 5**
- Dados em memória (array)

## 🧪 Testar

```bash
curl http://localhost:3000/tarefas
curl -X POST http://localhost:3000/tarefas \
  -H "Content-Type: application/json" \
  -d '{"nome":"Nova tarefa"}'
```
