import { Router } from "express";

import {
    listarEquipamentos,
    cadastrarEquipamento,
    editarEquipamento,
    excluirEquipamento
} from "../controllers/equipamentoController.js";

const router = Router();

router.get("/", listarEquipamentos);

router.post("/", cadastrarEquipamento);

router.put("/:id", editarEquipamento);

router.delete("/:id", excluirEquipamento);

export default router;