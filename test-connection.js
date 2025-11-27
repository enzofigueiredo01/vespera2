// =========================================================
// 🧪 Script de Teste de Conexão com MongoDB Atlas
// =========================================================

const { MongoClient } = require('mongodb');

// Connection string do MongoDB Atlas
const uri = process.env.MONGODB_URI || 'mongodb+srv://rm16646_db_user:IOIiIU8dAvMOYj4K@clusterfiapschool.andhygc.mongodb.net/MY_LIFE_APP?retryWrites=true&w=majority&appName=ClusterFiapSchool';
const nomeBanco = process.env.MONGODB_DB_NAME || 'MY_LIFE_APP';

async function testConnection() {
  const client = new MongoClient(uri);
  const timestamp = () => new Date().toISOString();

  console.log(`\n[${timestamp()}] 🧪 Iniciando teste de conexão com MongoDB Atlas...\n`);
  console.log(`📡 URI: ${uri.replace(/:[^:@]+@/, ':****@')}`); // Ocultar senha
  console.log(`🗄️  Banco: ${nomeBanco}\n`);

  try {
    // Tentar conectar
    console.log(`[${timestamp()}] 🔌 Tentando conectar...`);
    await client.connect();
    console.log(`[${timestamp()}] ✅ Conexão estabelecida com sucesso!\n`);

    // Verificar banco de dados
    const db = client.db(nomeBanco);
    console.log(`[${timestamp()}] 📁 Acessando banco: ${nomeBanco}`);

    // Listar coleções
    const collections = await db.listCollections().toArray();
    console.log(`[${timestamp()}] 📚 Coleções encontradas: ${collections.length}`);
    
    if (collections.length > 0) {
      console.log(`   Coleções:`);
      collections.forEach(col => {
        console.log(`   - ${col.name}`);
      });
    } else {
      console.log(`   (Nenhuma coleção ainda - será criada automaticamente no primeiro uso)`);
    }

    // Testar operação de escrita (criar coleção de teste)
    console.log(`\n[${timestamp()}] ✍️  Testando operação de escrita...`);
    const testCollection = db.collection('test_connection');
    const testDoc = {
      teste: true,
      timestamp: new Date(),
      mensagem: 'Teste de conexão bem-sucedido'
    };
    
    const insertResult = await testCollection.insertOne(testDoc);
    console.log(`[${timestamp()}] ✅ Documento de teste inserido: ${insertResult.insertedId}`);

    // Testar operação de leitura
    console.log(`[${timestamp()}] 📖 Testando operação de leitura...`);
    const foundDoc = await testCollection.findOne({ teste: true });
    console.log(`[${timestamp()}] ✅ Documento encontrado: ${foundDoc ? 'Sim' : 'Não'}`);

    // Limpar documento de teste
    await testCollection.deleteOne({ _id: insertResult.insertedId });
    console.log(`[${timestamp()}] 🧹 Documento de teste removido`);

    // Verificar coleção de usuários
    console.log(`\n[${timestamp()}] 👤 Verificando coleção de usuários...`);
    const usuariosCollection = db.collection('usuarios');
    const userCount = await usuariosCollection.countDocuments();
    console.log(`[${timestamp()}] 📊 Usuários cadastrados: ${userCount}`);

    if (userCount > 0) {
      const sampleUsers = await usuariosCollection.find({}).limit(3).toArray();
      console.log(`   Exemplos (sem senha):`);
      sampleUsers.forEach(user => {
        console.log(`   - ${user.nome} (${user.email})`);
      });
    }

    console.log(`\n[${timestamp()}] ✅ Todos os testes passaram com sucesso!`);
    console.log(`[${timestamp()}] 🎉 MongoDB Atlas está pronto para uso!\n`);

  } catch (error) {
    console.error(`\n[${timestamp()}] ❌ ERRO no teste de conexão:`);
    console.error(`   Tipo: ${error.name}`);
    console.error(`   Mensagem: ${error.message}`);
    
    if (error.message.includes('authentication')) {
      console.error(`\n💡 Dica: Verifique se o usuário e senha estão corretos`);
    } else if (error.message.includes('IP')) {
      console.error(`\n💡 Dica: Adicione seu IP à whitelist do MongoDB Atlas`);
      console.error(`   Acesse: https://cloud.mongodb.com/ > Network Access`);
      console.error(`   Adicione: 0.0.0.0/0 (para permitir todos) ou seu IP específico`);
    } else if (error.message.includes('timeout')) {
      console.error(`\n💡 Dica: Verifique sua conexão com a internet`);
    }
    
    console.error(`\n`);
    process.exit(1);
  } finally {
    await client.close();
    console.log(`[${timestamp()}] 🔌 Conexão fechada\n`);
  }
}

// Executar teste
testConnection().catch(console.error);

