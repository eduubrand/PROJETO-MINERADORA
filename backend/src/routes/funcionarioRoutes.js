import { Router } from "express";

import {
    listarFuncionarios,
    cadastrarFuncionario,
    atualizarFuncionario,
    excluirFuncionario
} from "../controllers/funcionarioController.js";

const router = Router();

router.get("/", listarFuncionarios);
router.post("/", cadastrarFuncionario);
router.put("/:id", atualizarFuncionario);
router.delete("/:id", excluirFuncionario);

export default router;