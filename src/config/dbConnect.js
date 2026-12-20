// config/dbConnect.js
import mongoose from "mongoose";

async function conectarDatabase() {
  mongoose.connection.on("error", (erro) => {
    console.error("Erro de conexão:", erro);
  });

  mongoose.connection.once("open", () => {
    console.log("Conexão com o banco feita com sucesso");
  });

  await mongoose.connect(process.env.DB_CONNECTION_STRING);

  return mongoose.connection;
}

export default conectarDatabase;