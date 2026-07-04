import { useEffect, useState } from "react";
import api from "../services/api";

export default function Servicos() {

    const [servicos, setServicos] = useState([]);
    const [nome, setNome] = useState("");
    const [descricao, setDescricao] = useState("");
    const [editando, setEditando] = useState(null);

    useEffect(() => {
        listarServicos();
    }, []);

    async function listarServicos() {

        try {

            const response = await api.get("/servicos");

            setServicos(response.data);

        } catch (error) {

            console.log(error);

        }

    }

    async function cadastrar() {

        if (!nome || !descricao) {
            alert("Preencha todos os campos.");
            return;
        }

        try {

            await api.post("/servicos", {
                nome,
                descricao
            });

            limparFormulario();
            listarServicos();

        } catch (error) {

            console.log(error);
            alert("Erro ao cadastrar.");

        }

    }

    async function salvarEdicao() {

        if (!nome || !descricao) {
            alert("Preencha todos os campos.");
            return;
        }

        try {

            await api.put(`/servicos/${editando}`, {
                nome,
                descricao
            });

            limparFormulario();
            listarServicos();

        } catch (error) {

            console.log(error);
            alert("Erro ao editar.");

        }

    }

    async function excluir(id) {

        if (!window.confirm("Deseja excluir este serviço?")) {
            return;
        }

        try {

            await api.delete(`/servicos/${id}`);

            listarServicos();

        } catch (error) {

            console.log(error);
            alert("Erro ao excluir.");

        }

    }

    function editar(servico) {

        setNome(servico.nome);
        setDescricao(servico.descricao);
        setEditando(servico.id);

    }

    function limparFormulario() {

        setNome("");
        setDescricao("");
        setEditando(null);

    }

    return (

        <div className="container">

            <div className="layout">

                <div className="formulario">

                    <h2>Cadastro de Serviços</h2>

                    <input
                        type="text"
                        placeholder="Nome do serviço"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Descrição"
                        value={descricao}
                        onChange={(e) => setDescricao(e.target.value)}
                    />

                    {

                        editando === null ?

                            <button
                                className="btn btnCadastrar"
                                onClick={cadastrar}
                            >
                                Cadastrar
                            </button>

                            :

                            <>
                                <button
                                    className="btn btnSalvar"
                                    onClick={salvarEdicao}
                                >
                                    Salvar
                                </button>

                                <button
                                    className="btn"
                                    onClick={limparFormulario}
                                >
                                    Cancelar
                                </button>
                            </>

                    }

                </div>

                <div className="lista">

                    {

                        servicos.length === 0 ?

                            <p>Nenhum serviço cadastrado.</p>

                            :

                            servicos.map((servico) => (

                                <div
                                    key={servico.id}
                                    className="card"
                                >

                                    <h3>{servico.nome}</h3>

                                    <p>
                                        <strong>Descrição:</strong> {servico.descricao}
                                    </p>

                                    <div className="botoes">

                                        <button
                                            className="btn btnEditar"
                                            onClick={() => editar(servico)}
                                        >
                                            Editar
                                        </button>

                                        <button
                                            className="btn btnExcluir"
                                            onClick={() => excluir(servico.id)}
                                        >
                                            Excluir
                                        </button>

                                    </div>

                                </div>

                            ))

                    }

                </div>

            </div>

        </div>

    );

}