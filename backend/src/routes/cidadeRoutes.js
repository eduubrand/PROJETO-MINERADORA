import { Router } from "express";

import {
    listarCidades,
    cadastrarCidade,
    atualizarCidade,
    excluirCidade
} from "../controllers/cidadeController.js";

const router = Router();

router.get("/", listarCidades);
router.post("/", cadastrarCidade);
router.put("/:id", atualizarCidade);
router.delete("/:id", excluirCidade);

export default router;