# 🏎️ F1 Minimal API (Node.js + Fastify + TypeScript)

Uma API REST **minimalista e somente leitura (read-only)** desenvolvida com **Node.js**, **Fastify** e **TypeScript** com foco no aprendizado dos fundamentos de backend e do protocolo HTTP.

O objetivo do projeto não é criar uma API completa, mas entender **como uma requisição HTTP é recebida, processada e respondida pelo servidor**.

---

## 📚 Conceitos praticados

Este projeto foi criado durante meus estudos de backend e prioriza a base antes de frameworks complexos.

Principais conceitos aplicados:

* Criação de servidor HTTP com Node.js
* Rotas utilizando Fastify
* Parâmetros de rota (`params`)
* Tratamento de requisições e respostas (`request` / `reply`)
* Status HTTP (200, 400, 404, 500)
* Validação de entrada do usuário
* Retorno em JSON
* Organização de projeto em módulos
* TypeScript aplicado ao backend

---

## 🧱 Estrutura do Projeto

```
src/
│
├── server.ts           # Inicialização do servidor
│
├── routes/             # Definição dos endpoints
│   ├── drivers-routes.ts
│   └── teams-routes.ts
│
├── data/               # Dados simulando um banco de dados
│   ├── drivers.ts
│   └── teams.ts
│
└── models/             # Tipagem TypeScript
    ├── driver.ts
    └── team.ts
```

O projeto utiliza arrays em memória para simular um banco de dados, permitindo focar apenas no funcionamento do servidor e do HTTP.

---

## 🚀 Como executar o projeto

### 1) Clonar o repositório

```
git clone https://github.com/SEU-USUARIO/f1-minimal-api.git
```

### 2) Acessar a pasta do projeto

```
cd f1-minimal-api
```

### 3) Instalar dependências

```
npm install
```

### 4) Rodar o servidor

```
npm run start:watch
```

O servidor iniciará em:

```
http://localhost:3333
```

---

## 🔌 Endpoints disponíveis

### Listar todas as equipes

```
GET /teams
```

### Listar todos os pilotos

```
GET /drivers
```

### Buscar piloto por ID

```
GET /drivers/:id
```

Exemplo:

```
GET /drivers/1
```

---

## 📡 Exemplos de respostas

### Sucesso (200)

```json
{
  "id": 1,
  "name": "Max Verstappen",
  "team": "Red Bull Racing"
}
```

### ID inválido (400)

```json
{
  "message": "Invalid driver id"
}
```

### Não encontrado (404)

```json
{
  "message": "Driver not found"
}
```

---

## 🎯 Objetivo educacional

Este projeto foi desenvolvido com foco em compreender os fundamentos do backend:

* como o navegador se comunica com o servidor
* como URLs são interpretadas
* como dados externos entram na aplicação
* como o servidor responde corretamente

Antes de utilizar frameworks mais complexos (NestJS, banco de dados, autenticação, etc.), o objetivo foi dominar a base do funcionamento de uma API HTTP.

---

## 🛠️ Tecnologias utilizadas

* Node.js
* Fastify
* TypeScript
* tsx
* @fastify/cors

---

## 📌 Observações

A API é intencionalmente **read-only** (apenas leitura).
Operações de escrita (POST, PUT, DELETE) e persistência em banco de dados poderão ser adicionadas futuramente conforme a evolução dos estudos.

---

## 👨‍💻 Autor

Desenvolvido por **Diego Marayo**

