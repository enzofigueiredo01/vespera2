# ✅ Teste de Integração - Cadastro e Login

## 🧪 Validação da Conexão

A conexão com MongoDB Atlas foi **validada com sucesso**! ✅

```
✅ Conexão estabelecida
✅ Operações de leitura funcionando
✅ Operações de escrita funcionando
✅ Coleção de usuários pronta para uso
```

## 📋 Como Testar

### 1. Iniciar o Servidor

```bash
cd Véspera
npm start
```

### 2. Testar Cadastro

1. Acesse: `http://localhost:3000/registro`
2. Preencha o formulário:
   - Nome: Seu nome
   - E-mail: seu@email.com
   - Senha: suaSenha123
3. Clique em "Criar Conta"
4. Você deve ver: "Registro realizado com sucesso! Faça login."

**Verificar no console do servidor:**
- ✅ Deve mostrar logs detalhados do processo
- ✅ Deve confirmar inserção no MongoDB

### 3. Testar Login

1. Acesse: `http://localhost:3000/login`
2. Use as credenciais que acabou de criar
3. Clique em "Entrar"
4. Você deve ser redirecionado e ver mensagem de boas-vindas

**Verificar no console do servidor:**
- ✅ Deve mostrar busca do usuário
- ✅ Deve confirmar validação da senha
- ✅ Deve criar sessão

### 4. Verificar no MongoDB Atlas

1. Acesse: https://cloud.mongodb.com/
2. Vá em **Collections**
3. Selecione o banco `MY_LIFE_APP`
4. Veja a coleção `usuarios`
5. Deve aparecer o usuário cadastrado (senha criptografada)

## 🔍 Logs Esperados

### No Cadastro:
```
🚀 Nova tentativa de REGISTRO
✅ Conectado ao MongoDB: Atlas
📩 Dados recebidos:
    Nome: [nome]
    E-mail: [email]
    Senha: *** (oculta)
🔍 Buscando e-mail no banco...
✅ E-mail disponível: [email]
🔐 Gerando hash da senha...
✅ Hash gerado (10 rounds)
📥 Inserindo no MongoDB:
🎉 Usuário inserido com sucesso!
✅ Redirecionado para /login
```

### No Login:
```
🔑 Nova tentativa de LOGIN
✅ Conectado ao MongoDB: Atlas
📩 Dados recebidos:
    E-mail: [email]
    Senha: *** (oculta)
🔍 Buscando usuário no banco...
✅ Usuário encontrado: [nome]
🔐 Verificando senha...
🎉 Login bem-sucedido!
```

## ⚠️ Problemas Comuns

### Erro: "Cannot connect to MongoDB"
- Verifique se o IP está na whitelist do MongoDB Atlas
- Confirme que a connection string está correta
- Teste com: `node test-connection.js`

### Erro: "E-mail já cadastrado"
- Isso é esperado se você já cadastrou esse e-mail
- Use outro e-mail ou delete o usuário no MongoDB Atlas

### Erro: "E-mail ou senha incorretos"
- Verifique se digitou corretamente
- Confirme que o usuário existe no banco
- Verifique os logs do servidor

## 📊 Verificar Usuários no Banco

Execute o script de teste:
```bash
node test-connection.js
```

Isso mostrará quantos usuários estão cadastrados.

## ✅ Checklist de Validação

- [ ] Servidor inicia sem erros
- [ ] Conexão com MongoDB estabelecida
- [ ] Cadastro de novo usuário funciona
- [ ] E-mail duplicado é detectado
- [ ] Login com credenciais corretas funciona
- [ ] Login com credenciais incorretas é bloqueado
- [ ] Sessão é criada após login
- [ ] Usuário aparece no MongoDB Atlas

## 🎯 Próximos Passos

Após validar que tudo funciona localmente:
1. Configure as variáveis de ambiente no Azure
2. Faça o deploy
3. Teste novamente no ambiente de produção

