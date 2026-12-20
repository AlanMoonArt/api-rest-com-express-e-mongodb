import express from "express";
import conectarDatabase from "./config/dbConnect.js";
import routes from "./routes/index.js"

const conexao = await conectarDatabase();

const app = express();
routes(app);

export default app;
