import supabase from "../config/supabaseClient.js";

export async function listarServicos(req, res) {

    const { data, error } = await supabase
        .from("servicos")
        .select("*")
        .order("id");

    if (error) return res.status(500).json(error);

    res.json(data);
}

export async function cadastrarServico(req, res) {

    const { nome, descricao } = req.body;

    const { data, error } = await supabase
        .from("servicos")
        .insert([{ nome, descricao }])
        .select();

    if (error) return res.status(500).json(error);

    res.status(201).json(data);
}

export async function atualizarServico(req, res) {

    const { id } = req.params;
    const { nome, descricao } = req.body;

    const { data, error } = await supabase
        .from("servicos")
        .update({ nome, descricao })
        .eq("id", id)
        .select();

    if (error) return res.status(500).json(error);

    res.json(data);
}

export async function excluirServico(req, res) {

    const { id } = req.params;

    const { error } = await supabase
        .from("servicos")
        .delete()
        .eq("id", id);

    if (error) return res.status(500).json(error);

    res.json({ mensagem: "Serviço removido com sucesso" });
}