import express from 'express'

const app = express()
app.use(express.json())

let tarefas = [
  { id: 1, nome: 'Aprender Node', concluida: false },
  { id: 2, nome: 'Fazer uma API', concluida: false },
]

app.get('/tarefas', (req, res) => {
  res.json(tarefas)
})

app.post('/tarefas', (req, res) => {
  const { nome } = req.body
  if (!nome) return res.status(400).json({ erro: 'nome é obrigatório' })

  const nova = { id: tarefas.length + 1, nome, concluida: false }
  tarefas.push(nova)
  res.status(201).json(nova)
})

app.put('/tarefas/:id', (req, res) => {
  const id = Number(req.params.id)
  const tarefa = tarefas.find(t => t.id === id)
  if (!tarefa) return res.status(404).json({ erro: 'tarefa não encontrada' })

  if (req.body.nome) tarefa.nome = req.body.nome
  if (req.body.concluida !== undefined) tarefa.concluida = req.body.concluida
  res.json(tarefa)
})

app.delete('/tarefas/:id', (req, res) => {
  const id = Number(req.params.id)
  tarefas = tarefas.filter(t => t.id !== id)
  res.status(204).end()
})

app.listen(3000, () => {
  console.log('API rodando em http://localhost:3000')
})
