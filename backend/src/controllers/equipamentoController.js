import supabase from "../config/supabaseClient.js";

export async function listarEquipamentos(req, res) {

    const { data, error } = await supabase
        .from("equipamentos")
        .select("*")
        .order("id");

    if (error) {
        return res.status(500).json(error);
    }

    res.json(data);

}

export async function cadastrarEquipamento(req, res) {

    const { nome, setor } = req.body;

    const { data, error } = await supabase
        .from("equipamentos")
        .insert([
            {
                nome,
                setor
            }
        ])
        .select();

    if (error) {
        return res.status(500).json(error);
    }

    res.status(201).json(data);

}

export async function editarEquipamento(req, res) {

    const { id } = req.params;

    const { nome, setor } = req.body;

    const { data, error } = await supabase
        .from("equipamentos")
        .update({
            nome,
            setor
        })
        .eq("id", id)
        .select();

    if (error) {
        return res.status(500).json(error);
    }

    res.json(data);

}

export async function excluirEquipamento(req, res) {

    const { id } = req.params;

    const { error } = await supabase
        .from("equipamentos")
        .delete()
        .eq("id", id);

    if (error) {
        return res.status(500).json(error);
    }

    res.json({
        mensagem: "Equipamento excluído com sucesso."
    });

}