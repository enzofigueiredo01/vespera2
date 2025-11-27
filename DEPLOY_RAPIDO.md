# ⚡ Deploy Rápido - Azure Web App (Sem Configuração Manual)

## 🎯 Deploy Automático em 3 Passos

O projeto está **100% configurado** para deploy automático. Siga apenas estes 3 passos:

### Passo 1: Criar Web App no Azure (Uma vez apenas)

1. Acesse: https://portal.azure.com
2. Clique em **"Criar um recurso"**
3. Procure por **"Web App"**
4. Preencha:
   - **Nome**: `vespera-app` (ou outro disponível)
   - **Runtime stack**: `Node.js 18 LTS`
   - **Sistema operacional**: `Linux` (recomendado)
   - **Plano**: Escolha um plano (Free tier disponível)
5. Clique em **"Criar"**

### Passo 2: Configurar Variáveis de Ambiente (Uma vez apenas)

No Portal Azure, vá até seu Web App:

1. **Configuração** > **Variáveis de aplicação**
2. Adicione estas 4 variáveis:

```
MONGODB_URI = mongodb+srv://rm16646_db_user:IOIiIU8dAvMOYj4K@clusterfiapschool.andhygc.mongodb.net/MY_LIFE_APP?retryWrites=true&w=majority&appName=ClusterFiapSchool

MONGODB_DB_NAME = MY_LIFE_APP

SESSION_SECRET = e94f8c1631e0ec7993c4c7962917ab61d007afc3686de43101ef897b044a20f6

NODE_ENV = production
```

3. Clique em **"Salvar"** no topo

### Passo 3: Configurar Deploy Automático (Uma vez apenas)

1. No Azure Portal, vá em **Centro de implantação**
2. Escolha **GitHub** (ou outra fonte)
3. Autorize e conecte seu repositório
4. Selecione branch: `main`
5. Clique em **"Salvar"**

## ✅ Pronto!

Agora é só fazer push e o deploy acontece automaticamente:

```bash
git add .
git commit -m "Deploy automático"
git push origin main
```

O Azure fará o deploy automaticamente a cada push! 🚀

## 🔍 Verificar Deploy

1. Acesse: `https://seu-app.azurewebsites.net`
2. Veja os logs em: **Centro de implantação > Logs**
3. Verifique erros em: **Log stream**

## 📋 Checklist Rápido

- [ ] Web App criado no Azure
- [ ] 4 variáveis de ambiente configuradas
- [ ] Deploy automático configurado (GitHub/Azure DevOps)
- [ ] MongoDB Atlas com IP `0.0.0.0/0` na whitelist
- [ ] Primeiro push feito
- [ ] Aplicação acessível online

## 🆘 Problemas?

- **Erro de conexão**: Verifique se `0.0.0.0/0` está na whitelist do MongoDB Atlas
- **Erro de build**: Verifique os logs em **Centro de implantação**
- **Aplicação não inicia**: Verifique **Log stream** no Azure Portal

