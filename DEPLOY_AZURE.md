# 🚀 Guia de Deploy Automático - Azure Web App

Este guia explica como fazer o deploy **automático** da aplicação Véspera no Azure Web App.

## ⚡ Deploy Automático Configurado

O projeto já está **100% configurado** para deploy automático! 

**📋 Para deploy rápido, consulte: [DEPLOY_RAPIDO.md](./DEPLOY_RAPIDO.md)**

Basta seguir os passos abaixo e o deploy acontecerá automaticamente a cada push.

## 📋 Pré-requisitos

1. Conta no Azure (https://azure.microsoft.com/)
2. Git instalado
3. Repositório no GitHub (recomendado para deploy automático)
4. MongoDB Atlas já configurado (veja [GUIA_MONGODB.md](./GUIA_MONGODB.md))

## 🔧 Configuração Inicial

### 1. Criar Web App no Azure

#### Via Portal Azure:
1. Acesse https://portal.azure.com
2. Clique em "Criar um recurso"
3. Procure por "Web App"
4. Preencha:
   - **Nome**: vespera-app (ou outro nome disponível)
   - **Runtime stack**: Node.js 18 LTS ou superior
   - **Sistema operacional**: Linux (recomendado) ou Windows
   - **Plano**: Escolha um plano adequado (Free tier disponível para testes)
5. Clique em "Criar"

#### Via Azure CLI:
```bash
az webapp create \
  --resource-group <seu-resource-group> \
  --plan <seu-app-service-plan> \
  --name vespera-app \
  --runtime "NODE:18-lts"
```

### 2. Configurar MongoDB Atlas

**📋 Consulte o arquivo [GUIA_MONGODB.md](./GUIA_MONGODB.md) para instruções detalhadas.**

**Resumo rápido:**
1. Acesse: [https://cloud.mongodb.com/v2/69284d7e7613da0fe1bca628#/clusters](https://cloud.mongodb.com/v2/69284d7e7613da0fe1bca628#/clusters)
2. Vá em **Network Access** e adicione `0.0.0.0/0` (ou IPs específicos do Azure)
3. Suas credenciais já estão configuradas no código

### 3. Configurar Variáveis de Ambiente (IMPORTANTE)

No Portal Azure:
1. Vá até seu Web App
2. Navegue até **Configuração** > **Variáveis de aplicação**
3. Adicione as seguintes variáveis:

| Nome | Valor | Descrição |
|------|-------|-----------|
| `MONGODB_URI` | `mongodb+srv://rm16646_db_user:IOIiIU8dAvMOYj4K@clusterfiapschool.andhygc.mongodb.net/MY_LIFE_APP?retryWrites=true&w=majority&appName=ClusterFiapSchool` | String de conexão do MongoDB Atlas |
| `MONGODB_DB_NAME` | `MY_LIFE_APP` | Nome do banco de dados |
| `SESSION_SECRET` | `sua-chave-secreta-aqui` | Chave secreta para sessões (gere uma aleatória) |
| `NODE_ENV` | `production` | Ambiente de produção |

**⚠️ IMPORTANTE**: 
- Gere uma chave secreta forte para `SESSION_SECRET`:
  ```bash
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  ```
- **Nunca compartilhe suas credenciais publicamente!**

### 4. Configurar MongoDB Atlas (IMPORTANTE - Fazer antes do deploy)

**📋 Consulte o arquivo [GUIA_MONGODB.md](./GUIA_MONGODB.md) para instruções detalhadas.**

**Link direto**: [https://cloud.mongodb.com/v2/69284d7e7613da0fe1bca628#/clusters](https://cloud.mongodb.com/v2/69284d7e7613da0fe1bca628#/clusters)

**Passos rápidos:**
1. Acesse o link acima
2. Vá em **Network Access**
3. Adicione IP: `0.0.0.0/0` (permite acesso do Azure)
4. Clique em **Confirm**

**⚠️ CRÍTICO**: Sem isso, o Azure não conseguirá conectar ao MongoDB!

## 📦 Deploy Automático

### ⚡ Opção 1: Deploy Automático via GitHub (RECOMENDADO)

**O projeto já está configurado para deploy automático!**

1. **Faça push do código para o GitHub:**
   ```bash
   git add .
   git commit -m "Deploy automático Azure"
   git push origin main
   ```

2. **Configure o Deployment Center no Azure (apenas uma vez):**
   - No Portal Azure, vá até seu Web App
   - Navegue até **Centro de implantação**
   - Escolha **GitHub** como fonte
   - Autorize o Azure a acessar seu GitHub
   - Selecione: Repositório, Branch (`main`), e pasta raiz
   - Clique em **Salvar**

3. **Deploy Automático:**
   - ✅ A cada push na branch `main`, o Azure fará deploy automaticamente
   - ✅ Acompanhe o progresso em **Centro de implantação > Logs**
   - ✅ Receba notificações de sucesso/falha

**🎉 Pronto! Agora é só fazer push e o deploy acontece automaticamente!**

### Opção 2: Deploy via Azure CLI

```bash
# Fazer login
az login

# Configurar deployment source
az webapp deployment source config-local-git \
  --name vespera-app \
  --resource-group <seu-resource-group>

# Adicionar remote
git remote add azure <url-do-git-azure>

# Fazer deploy
git push azure main
```

### Opção 3: Deploy via ZIP

```bash
# Criar ZIP do projeto (sem node_modules)
zip -r deploy.zip . -x "node_modules/*" ".git/*" "*.log"

# Fazer deploy via Azure CLI
az webapp deployment source config-zip \
  --resource-group <seu-resource-group> \
  --name vespera-app \
  --src deploy.zip
```

## 🔍 Verificação Pós-Deploy

1. Acesse: `https://seu-app.azurewebsites.net`
2. Verifique os logs:
   - Portal Azure > Web App > **Log stream**
   - Ou: Portal Azure > Web App > **Logs** > **Application Logging**

## 🛠️ Troubleshooting

### Problema: Aplicação não inicia
- Verifique os logs no Azure Portal
- Confirme que a variável `PORT` está sendo usada (já configurada no código)
- Verifique se o `package.json` tem o script `start` correto

### Problema: Erro de conexão com MongoDB
- Verifique se `MONGODB_URI` está configurada corretamente
- Confirme que o IP do Azure está na whitelist do MongoDB Atlas
- Verifique os logs de conexão

### Problema: Imagens não carregam
- Verifique se a pasta `imagens/` está incluída no deploy
- Confirme que os caminhos estão corretos (usando `/imagens/...`)

### Problema: Sessões não funcionam
- Verifique se `SESSION_SECRET` está configurada
- Em produção, use uma chave secreta forte

## 📝 Notas Importantes

1. **Node.js Version**: O Azure Web App suporta Node.js 18 LTS ou superior
2. **Porta**: O Azure define automaticamente a porta via `process.env.PORT`
3. **MongoDB**: Use MongoDB Atlas em produção (não use MongoDB local)
4. **Sessões**: Em produção, considere usar Redis ou Azure Cache para sessões
5. **HTTPS**: O Azure fornece HTTPS automaticamente

## 🔐 Segurança

- ✅ Nunca commite arquivos `.env` ou credenciais
- ✅ Use variáveis de ambiente para configurações sensíveis
- ✅ Gere chaves secretas fortes para produção
- ✅ Configure CORS se necessário
- ✅ Use HTTPS (já configurado pelo Azure)

## 📚 Recursos Adicionais

- [Documentação Azure Web Apps](https://docs.microsoft.com/azure/app-service/)
- [Node.js no Azure](https://docs.microsoft.com/azure/app-service/quickstart-nodejs)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

