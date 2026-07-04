import supabase from "../config/supabaseClient.js";

export async function listarCidades(req, res) {

    const { data, error } = await supabase
        .from("cidades")
        .select("*")
        .order("id");

    if (error) return res.status(500).json(error);

    res.json(data);
}

export async function cadastrarCidade(req, res) {

    const { nome } = req.body;

    const { data, error } = await supabase
        .from("cidades")
        .insert([{ nome }])
        .select();

    if (error) return res.status(500).json(error);

    res.status(201).json(data);
}

export async function atualizarCidade(req, res) {

    const { id } = req.params;
    const { nome } = req.body;

    const { data, error } = await supabase
        .from("cidades")
        .update({ nome })
        .eq("id", id)
        .select();

    if (error) return res.status(500).json(error);

    res.json(data);
}

export async function excluirCidade(req, res) {

    const { id } = req.params;

    const { error } = await supabase
        .from("cidades")
        .delete()
        .eq("id", id);

    if (error) return res.status(500).json(error);

    res.json({ mensagem: "Cidade removida com sucesso" });
}