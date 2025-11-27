# ⚡ Início Rápido - Véspera

## 🚀 Deploy Automático no Azure (3 Passos)

### 1️⃣ Criar Web App
- Portal Azure > Criar Web App
- Nome: `vespera-app`
- Runtime: Node.js 18 LTS
- OS: Linux

### 2️⃣ Configurar Variáveis (4 variáveis)
```
MONGODB_URI = mongodb+srv://rm16646_db_user:IOIiIU8dAvMOYj4K@clusterfiapschool.andhygc.mongodb.net/MY_LIFE_APP?retryWrites=true&w=majority&appName=ClusterFiapSchool
MONGODB_DB_NAME = MY_LIFE_APP
SESSION_SECRET = e94f8c1631e0ec7993c4c7962917ab61d007afc3686de43101ef897b044a20f6
NODE_ENV = production
```

### 3️⃣ Conectar GitHub
- Centro de implantação > GitHub
- Conectar repositório
- Branch: `main`

**Pronto! Agora é só fazer `git push` e o deploy acontece automaticamente!** 🎉

---

## 🗄️ MongoDB Atlas

**Acessar**: [https://cloud.mongodb.com/v2/69284d7e7613da0fe1bca628#/clusters](https://cloud.mongodb.com/v2/69284d7e7613da0fe1bca628#/clusters)

**IMPORTANTE**: Adicione `0.0.0.0/0` na whitelist (Network Access) para o Azure funcionar!

---

## 📚 Documentação Completa

- **README.md** - Visão geral do projeto
- **DEPLOY_RAPIDO.md** - Deploy em 3 passos
- **DEPLOY_AZURE.md** - Guia completo de deploy
- **GUIA_MONGODB.md** - Como usar o MongoDB Atlas
- **TESTE_INTEGRACAO.md** - Como testar cadastro/login

---

## ✅ Tudo Pronto!

O projeto está 100% configurado para deploy automático. Basta seguir os 3 passos acima!

