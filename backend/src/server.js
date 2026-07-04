import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import equipamentoRoutes from "./routes/equipamentoRoutes.js";
import cidadeRoutes from "./routes/cidadeRoutes.js";
import funcionarioRoutes from "./routes/funcionarioRoutes.js";
import servicoRoutes from "./routes/servicoRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ mensagem: "API funcionando" });
});

app.use("/equipamentos", equipamentoRoutes);
app.use("/cidades", cidadeRoutes);
app.use("/funcionarios", funcionarioRoutes);
app.use("/servicos", servicoRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Servidor rodando na porta " + PORT);
});