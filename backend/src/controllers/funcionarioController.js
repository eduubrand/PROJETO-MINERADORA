import supabase from "../config/supabaseClient.js";

export async function listarFuncionarios(req, res) {

    const { data, error } = await supabase
        .from("funcionarios")
        .select("*")
        .order("id");

    if (error) return res.status(500).json(error);

    res.json(data);
}

export async function cadastrarFuncionario(req, res) {

    const { nome, cargo } = req.body;

    const { data, error } = await supabase
        .from("funcionarios")
        .insert([{ nome, cargo }])
        .select();

    if (error) return res.status(500).json(error);

    res.status(201).json(data);
}

export async function atualizarFuncionario(req, res) {

    const { id } = req.params;
    const { nome, cargo } = req.body;

    const { data, error } = await supabase
        .from("funcionarios")
        .update({ nome, cargo })
        .eq("id", id)
        .select();

    if (error) return res.status(500).json(error);

    res.json(data);
}

export async function excluirFuncionario(req, res) {

    const { id } = req.params;

    const { error } = await supabase
        .from("funcionarios")
        .delete()
        .eq("id", id);

    if (error) return res.status(500).json(error);

    res.json({ mensagem: "Funcionário removido com sucesso" });
}