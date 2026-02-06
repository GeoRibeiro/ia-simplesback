import express from "express"

const app = express()

app.get("/", (request, response) => {
  response.json({
    message1: "Eu: Hallou",
    message2: "CHAT: Olá professor, O projeto backend foi desenvolvido seguindo as orientações da atividade. Utilizei Node com Express, configurado como type module, servidor na porta 3333 e rota principal retornando um objeto JSON com mensagem para o frontend. Também incluí o arquivo gitignore e organizei o projeto de forma simples para fácil execução com o comando npm run dev.Agradeço pela atividade, foi um ótimo exercício para praticar a estrutura básica de um backend. Fico à disposição para melhorias ou correções caso necessário"
  })
})

app.listen(3333)
