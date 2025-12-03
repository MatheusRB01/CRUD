import  sequelize  from './config/database.js';
import app from './app.js';



async function syncDatabase() {
  try {
    await sequelize.authenticate();
    console.log('Conexão MySQL estabelecida.');
    await sequelize.sync();
    console.log('Modelos sincronizados.');
  } catch (error) {
    console.error('Erro no banco:', error);
  }
}

const PORT = process.env.PORT || 3000;
syncDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });
});