# 🗄️ Guia Completo - MongoDB Atlas

## 📍 Acessar o Painel do MongoDB Atlas

**Link Direto**: [https://cloud.mongodb.com/v2/69284d7e7613da0fe1bca628#/clusters](https://cloud.mongodb.com/v2/69284d7e7613da0fe1bca628#/clusters)

### Credenciais de Acesso

- **Usuário do Banco**: `rm16646_db_user`
- **Cluster**: `ClusterFiapSchool`
- **Banco de Dados**: `MY_LIFE_APP`

---

## 🔍 Verificar Dados e Conexões

### 1. Ver Usuários Cadastrados

1. Acesse o painel do MongoDB Atlas
2. No menu lateral, clique em **"Browse Collections"**
3. Selecione o banco: **`MY_LIFE_APP`**
4. Selecione a coleção: **`usuarios`**
5. Você verá todos os usuários cadastrados na aplicação

**Campos visíveis:**
- `_id`: ID único do usuário
- `nome`: Nome completo
- `email`: E-mail (único)
- `senha`: Hash criptografado (não é possível ver a senha original)
- `dataCriacao`: Data de cadastro

**⚠️ Importante**: As senhas estão criptografadas com bcrypt e não podem ser visualizadas em texto plano.

### 2. Ver Registros do Diário

1. Selecione a coleção: **`diario`**
2. Veja todos os registros de diário dos usuários

**Campos:**
- `_id`: ID único do registro
- `data`: Data do registro
- `emoji`: Emoji selecionado (😊, 😐, 😔, etc.)
- `titulo`: Título do dia
- `descricao`: Descrição detalhada
- `dataCriacao`: Data de criação do registro

### 3. Ver Mensagens de Contato

1. Selecione a coleção: **`contatos`**
2. Veja mensagens enviadas pelo formulário de contato

---

## 🔐 Gerenciar Acesso e Segurança

### Network Access (Whitelist de IPs)

**Para permitir acesso do Azure Web App:**

1. No menu lateral, clique em **"Network Access"**
2. Clique em **"Add IP Address"**
3. Para permitir acesso do Azure:
   - Selecione **"Allow Access from Anywhere"**
   - Digite: `0.0.0.0/0`
   - Clique em **"Confirm"**

**⚠️ Nota de Segurança**: 
- `0.0.0.0/0` permite acesso de qualquer IP
- Para produção, é recomendado usar IPs específicos do Azure
- Para obter os IPs do Azure, vá em: Azure Portal > Web App > Properties > Outbound IP Addresses

### Database Access (Usuários do Banco)

1. No menu lateral, clique em **"Database Access"**
2. Veja a lista de usuários do banco
3. Usuário atual: `rm16646_db_user`
4. Para criar novos usuários, clique em **"Add New Database User"**

---

## 📊 Monitoramento e Métricas

### Ver Métricas do Cluster

1. No painel principal, veja:
   - **CPU Usage**: Uso de CPU
   - **Memory Usage**: Uso de memória
   - **Storage**: Espaço utilizado
   - **Connections**: Conexões ativas

### Ver Logs

1. No menu lateral, clique em **"Logs"**
2. Selecione o tipo de log:
   - **MongoDB Logs**: Logs do servidor
   - **Real-Time Performance Panel**: Performance em tempo real

### Alertas

1. Configure alertas em **"Alerts"**
2. Receba notificações sobre:
   - Uso de recursos
   - Conexões
   - Performance

---

## 🔧 Connection String

### Connection String Completa

```
mongodb+srv://rm16646_db_user:IOIiIU8dAvMOYj4K@clusterfiapschool.andhygc.mongodb.net/MY_LIFE_APP?retryWrites=true&w=majority&appName=ClusterFiapSchool
```

### Como Obter a Connection String

1. No painel do MongoDB Atlas
2. Clique em **"Connect"** no cluster
3. Selecione **"Connect your application"**
4. Escolha o driver: **Node.js**
5. Copie a connection string
6. Substitua `<password>` pela senha do usuário

---

## 🧪 Testar Conexão

### Via Script de Teste

Execute no terminal:

```bash
cd Véspera
node test-connection.js
```

Isso testará:
- ✅ Conexão com o banco
- ✅ Operações de leitura
- ✅ Operações de escrita
- ✅ Listagem de coleções
- ✅ Contagem de usuários

### Via MongoDB Compass (Opcional)

1. Baixe o [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Use a connection string acima
3. Conecte e explore os dados visualmente

---

## 📈 Operações Comuns

### Contar Usuários

No MongoDB Atlas:
1. Vá em **Browse Collections**
2. Selecione `MY_LIFE_APP` > `usuarios`
3. Veja o contador no topo

### Buscar Usuário Específico

1. Na coleção `usuarios`
2. Use o filtro de busca
3. Digite o e-mail ou nome

### Deletar Usuário (se necessário)

1. Na coleção `usuarios`
2. Clique no documento
3. Clique em **"Delete"**
4. Confirme a exclusão

---

## 🔄 Backup e Restauração

### Criar Backup

1. No menu lateral, clique em **"Backups"**
2. Clique em **"Create Backup"**
3. Escolha o tipo de backup
4. Configure agendamento (opcional)

### Restaurar Backup

1. Vá em **"Backups"**
2. Selecione o backup desejado
3. Clique em **"Restore"**
4. Escolha o destino

---

## ⚠️ Troubleshooting

### Erro: "IP not whitelisted"
- **Solução**: Adicione o IP à whitelist em Network Access
- Use `0.0.0.0/0` temporariamente para testar

### Erro: "Authentication failed"
- **Solução**: Verifique usuário e senha
- Confirme que o usuário tem permissões adequadas

### Erro: "Connection timeout"
- **Solução**: Verifique sua conexão com internet
- Confirme que o cluster está ativo

### Não consigo ver os dados
- **Solução**: Verifique se está no banco correto (`MY_LIFE_APP`)
- Confirme que a coleção existe (será criada automaticamente no primeiro uso)

---

## 📚 Recursos Adicionais

- [Documentação MongoDB Atlas](https://docs.atlas.mongodb.com/)
- [MongoDB University](https://university.mongodb.com/)
- [MongoDB Compass](https://www.mongodb.com/products/compass)

---

## 🔗 Links Rápidos

- **Painel Principal**: [https://cloud.mongodb.com/v2/69284d7e7613da0fe1bca628#/clusters](https://cloud.mongodb.com/v2/69284d7e7613da0fe1bca628#/clusters)
- **Network Access**: [https://cloud.mongodb.com/v2/69284d7e7613da0fe1bca628#/security/network/whitelist](https://cloud.mongodb.com/v2/69284d7e7613da0fe1bca628#/security/network/whitelist)
- **Database Access**: [https://cloud.mongodb.com/v2/69284d7e7613da0fe1bca628#/security/database/users](https://cloud.mongodb.com/v2/69284d7e7613da0fe1bca628#/security/database/users)

