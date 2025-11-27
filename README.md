# 🌙 Véspera - Seu Diário Noturno Digital

<div align="center">

![Véspera Logo](imagens/vespa.png)

**Onde os seus dias acabam e os seus sonhos começam**

[![Azure](https://img.shields.io/badge/Azure-Web%20App-0078D4?logo=microsoft-azure)](https://azure.microsoft.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb)](https://www.mongodb.com/cloud/atlas)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js)](https://nodejs.org/)

</div>

---

## 📖 Sobre o Projeto

**Véspera** é uma aplicação web desenvolvida para auxiliar pessoas que ficam no celular antes de dormir a estabelecerem uma rotina de sono saudável. O projeto oferece ferramentas para registrar rotinas, acompanhar padrões de sono e obter informações sobre qualidade do descanso.

### 🎯 Proposta do Projeto

A proposta do Véspera é ajudar as pessoas a:
- ✅ **Estabelecer uma rotina de sono** personalizada e eficaz
- ✅ **Registrar e acompanhar** seus padrões de sono diariamente
- ✅ **Se informar** sobre qualidade do sono e bem-estar
- ✅ **Reduzir o uso de telas** antes de dormir através de um diário digital
- ✅ **Criar hábitos saudáveis** para melhorar a qualidade do descanso

### 🌟 Funcionalidades Principais

- **📔 Diário Digital**: Registre como foi seu dia, seus sentimentos e experiências antes de dormir
- **🤖 Veecky - Chatbot Inteligente**: Receba uma rotina de sono personalizada através de um questionário interativo
- **📚 Artigos e Vídeos**: Acesse conteúdo educativo sobre sono e bem-estar
- **🌙 Modo Noturno**: Interface otimizada para não prejudicar os olhos durante a noite
- **👤 Sistema de Autenticação**: Cadastre-se e mantenha seus registros privados e seguros
- **📊 Histórico de Registros**: Acompanhe sua evolução ao longo do tempo

---

## 🚀 Acesso Rápido

### 🌐 Aplicação Online
**Azure Web App**: [https://vespera-app.azurewebsites.net](https://vespera-app.azurewebsites.net)

### 🗄️ MongoDB Atlas
**Painel de Controle**: [https://cloud.mongodb.com/v2/69284d7e7613da0fe1bca628#/clusters](https://cloud.mongodb.com/v2/69284d7e7613da0fe1bca628#/clusters)

---

## 📋 Pré-requisitos

- Node.js 18+ instalado
- Conta no MongoDB Atlas (já configurada)
- Git (para deploy)

---

## 🛠️ Instalação e Execução Local

### 1. Clone o Repositório

```bash
git clone <url-do-repositorio>
cd Véspera
```

### 2. Instale as Dependências

```bash
npm install
```

### 3. Configure as Variáveis de Ambiente (Opcional)

Crie um arquivo `.env` na raiz do projeto:

```env
MONGODB_URI=mongodb+srv://rm16646_db_user:IOIiIU8dAvMOYj4K@clusterfiapschool.andhygc.mongodb.net/MY_LIFE_APP?retryWrites=true&w=majority&appName=ClusterFiapSchool
MONGODB_DB_NAME=MY_LIFE_APP
SESSION_SECRET=sua-chave-secreta-aqui
NODE_ENV=development
```

**Nota**: O projeto já está configurado para usar o MongoDB Atlas por padrão, então este passo é opcional.

### 4. Inicie o Servidor

```bash
npm start
```

A aplicação estará disponível em: `http://localhost:3000`

---

## 🗄️ MongoDB Atlas - Guia de Uso

### 📍 Acessar o Painel

1. Acesse: [https://cloud.mongodb.com/v2/69284d7e7613da0fe1bca628#/clusters](https://cloud.mongodb.com/v2/69284d7e7613da0fe1bca628#/clusters)
2. Faça login com suas credenciais

### 🔍 Verificar Conexões e Dados

#### Ver Usuários Cadastrados:
1. No painel do MongoDB Atlas, clique em **"Browse Collections"**
2. Selecione o banco de dados: **`MY_LIFE_APP`**
3. Selecione a coleção: **`usuarios`**
4. Você verá todos os usuários cadastrados (senhas estão criptografadas)

#### Ver Registros do Diário:
1. Selecione a coleção: **`diario`**
2. Veja todos os registros de diário dos usuários

#### Ver Contatos:
1. Selecione a coleção: **`contatos`**
2. Veja mensagens enviadas pelo formulário de contato

### 🔐 Gerenciar Acesso

#### Network Access (Whitelist de IPs):
1. No menu lateral, clique em **"Network Access"**
2. Para permitir acesso do Azure, adicione: `0.0.0.0/0`
3. Ou adicione IPs específicos do Azure Web App

#### Database Access (Usuários):
1. No menu lateral, clique em **"Database Access"**
2. Veja e gerencie usuários do banco de dados
3. Usuário atual: `rm16646_db_user`

### 📊 Monitoramento

#### Ver Métricas:
1. No cluster, veja métricas de uso em tempo real
2. Monitore conexões ativas
3. Acompanhe performance do banco

#### Logs:
1. Acesse **"Logs"** no menu lateral
2. Veja logs de conexões e operações

---

## ☁️ Deploy Automático no Azure

O projeto está configurado para deploy automático no Azure Web App. Siga os passos abaixo:

### Opção 1: Deploy via GitHub (Recomendado)

1. **Faça push do código para o GitHub**
   ```bash
   git add .
   git commit -m "Preparado para deploy"
   git push origin main
   ```

2. **Configure no Azure Portal:**
   - Acesse seu Web App no Azure Portal
   - Vá em **"Centro de implantação"**
   - Escolha **"GitHub"** como fonte
   - Autorize e selecione seu repositório
   - Selecione a branch `main`
   - Clique em **"Salvar"**

3. **Configure Variáveis de Ambiente:**
   - No Azure Portal, vá em **"Configuração" > "Variáveis de aplicação"**
   - Adicione:
     - `MONGODB_URI`: `mongodb+srv://rm16646_db_user:IOIiIU8dAvMOYj4K@clusterfiapschool.andhygc.mongodb.net/MY_LIFE_APP?retryWrites=true&w=majority&appName=ClusterFiapSchool`
     - `MONGODB_DB_NAME`: `MY_LIFE_APP`
     - `SESSION_SECRET`: (gere uma chave aleatória - veja abaixo)
     - `NODE_ENV`: `production`

4. **Gere SESSION_SECRET:**
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

5. **Deploy Automático:**
   - A cada push na branch `main`, o Azure fará deploy automaticamente
   - Acompanhe em **"Centro de implantação" > "Logs"**

### Opção 2: Deploy via Azure CLI

```bash
# Login no Azure
az login

# Configurar deployment source
az webapp deployment source config-local-git \
  --name vespera-app \
  --resource-group <seu-resource-group>

# Adicionar remote
git remote add azure <url-do-git-azure>

# Deploy
git push azure main
```

### Opção 3: Deploy via ZIP

```bash
# Criar ZIP (sem node_modules)
zip -r deploy.zip . -x "node_modules/*" ".git/*" "*.log"

# Deploy via Azure CLI
az webapp deployment source config-zip \
  --resource-group <seu-resource-group> \
  --name vespera-app \
  --src deploy.zip
```

---

## 📱 Como Usar o Aplicativo

### 1. Primeiro Acesso

1. Acesse a aplicação: `http://localhost:3000` (local) ou `https://vespera-app.azurewebsites.net` (produção)
2. Clique em **"Login"** no menu superior
3. Clique em **"Registrar"** para criar uma conta
4. Preencha: Nome, E-mail e Senha
5. Clique em **"Criar Conta"**

### 2. Fazer Login

1. Acesse a página de login
2. Digite seu e-mail e senha
3. Clique em **"Entrar"**
4. Você será redirecionado para a página inicial

### 3. Usar o Diário

1. No menu, clique em **"Diário"**
2. Selecione a data
3. Escolha como está se sentindo (emoji)
4. Digite um título para o dia
5. Escreva sobre seu dia (opcional)
6. Clique em **"Salvar"**

### 4. Conversar com Veecky

1. Clique no botão flutuante da **Veecky** (abelha) no canto inferior direito
2. Responda as perguntas do questionário:
   - Seu nome
   - Sua idade
   - Horário de dormir
   - Horário de acordar
   - Dificuldades com o sono
3. Receba sua rotina personalizada!

### 5. Ler Artigos

1. No menu, clique em **"Artigos"**
2. Explore artigos e vídeos sobre sono
3. Clique nos links para ler conteúdo completo

### 6. Modo Noturno

1. Clique no botão **"Modo Noturno"** no header
2. A interface mudará para cores escuras
3. Ideal para usar antes de dormir

---

## 🏗️ Estrutura do Projeto

```
Véspera/
├── server.js              # Servidor Express principal
├── package.json           # Dependências e scripts
├── views/                 # Páginas HTML
│   ├── home.html         # Página inicial
│   ├── login.html        # Login/Registro
│   ├── registro.html     # Página de registro
│   ├── diario.html      # Diário digital
│   └── artigos.html     # Artigos sobre sono
├── imagens/              # Imagens estáticas
│   ├── vespa.png        # Logo
│   ├── sono1-4.jpg      # Imagens do carrossel
│   └── ...              # Outras imagens
├── .gitignore           # Arquivos ignorados
├── web.config           # Configuração Azure (Windows)
├── .deployment          # Configuração de deploy
└── README.md            # Este arquivo
```

---

## 🔧 Tecnologias Utilizadas

- **Backend**: Node.js + Express.js
- **Banco de Dados**: MongoDB Atlas
- **Autenticação**: bcrypt + express-session
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Deploy**: Azure Web App
- **Versionamento**: Git

---

## 🔐 Segurança

- ✅ Senhas criptografadas com bcrypt (10 rounds)
- ✅ Sessões seguras com express-session
- ✅ Validação de dados no servidor
- ✅ Proteção contra SQL Injection (MongoDB)
- ✅ Variáveis de ambiente para credenciais
- ✅ HTTPS automático no Azure

---

## 📊 Banco de Dados

### Estrutura das Coleções

#### `usuarios`
```javascript
{
  _id: ObjectId,
  nome: String,
  email: String (único),
  senha: String (hash bcrypt),
  dataCriacao: Date
}
```

#### `diario`
```javascript
{
  _id: ObjectId,
  data: Date,
  emoji: String,
  titulo: String,
  descricao: String,
  dataCriacao: Date
}
```

#### `contatos`
```javascript
{
  _id: ObjectId,
  nome: String,
  email: String,
  mensagem: String,
  data: Date
}
```

---

## 🐛 Troubleshooting

### Erro: "Erro interno ao registrar usuário"
- Verifique se o MongoDB Atlas está acessível
- Confirme que seu IP está na whitelist
- Verifique os logs do servidor

### Erro: "E-mail já cadastrado"
- Use outro e-mail ou faça login com o existente
- Para resetar, delete o usuário no MongoDB Atlas

### Imagens não carregam
- Verifique se a pasta `imagens/` está no deploy
- Confirme que o servidor está servindo arquivos estáticos

### Erro de conexão com MongoDB
- Verifique a connection string
- Confirme que o IP está na whitelist do Atlas
- Teste com: `node test-connection.js`

---

## 📝 Variáveis de Ambiente

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `PORT` | Porta do servidor | `3000` |
| `MONGODB_URI` | Connection string MongoDB | Atlas (já configurado) |
| `MONGODB_DB_NAME` | Nome do banco | `MY_LIFE_APP` |
| `SESSION_SECRET` | Chave para sessões | Gerar aleatoriamente |
| `NODE_ENV` | Ambiente | `development` |

---

## 🤝 Contribuindo

Este é um projeto acadêmico desenvolvido pela equipe Véspera. Para contribuições:

1. Faça um fork do projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

---

## 👥 Equipe

- **Enzo** - Desenvolvimento
- **Larissa** - Design e UX
- **Matheus** - Backend
- **Mylena** - Frontend
- **Vinícius** - Banco de Dados

---

## 📄 Licença

ISC License

---

## 📞 Contato

- **E-mail**: vespera@gmail.com
- **Telefone**: (11) 55566-4444
- **MongoDB Atlas**: [Acessar Painel](https://cloud.mongodb.com/v2/69284d7e7613da0fe1bca628#/clusters)

---

## 🔗 Links Úteis

- [Azure Portal](https://portal.azure.com)
- [MongoDB Atlas Dashboard](https://cloud.mongodb.com/v2/69284d7e7613da0fe1bca628#/clusters)
- [Documentação Express.js](https://expressjs.com/)
- [Documentação MongoDB](https://docs.mongodb.com/)

---

<div align="center">

**Desenvolvido com 💜 pela equipe Véspera**

*Onde os seus dias acabam e os seus sonhos começam*

</div>
