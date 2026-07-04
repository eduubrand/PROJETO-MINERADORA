import { useEffect, useState } from "react";
import api from "../services/api";

export default function Equipamentos() {

    const [equipamentos, setEquipamentos] = useState([]);
    const [nome, setNome] = useState("");
    const [setor, setSetor] = useState("");
    const [editando, setEditando] = useState(null);

    useEffect(() => {
        listarEquipamentos();
    }, []);

    async function listarEquipamentos() {

        try {

            const response = await api.get("/equipamentos");

            setEquipamentos(response.data);

        } catch (error) {

            console.log(error);

        }

    }

    async function cadastrar() {

        if (!nome || !setor) {
            alert("Preencha todos os campos.");
            return;
        }

        try {

            await api.post("/equipamentos", {
                nome,
                setor
            });

            limparFormulario();
            listarEquipamentos();

        } catch (error) {

            console.log(error);
            alert("Erro ao cadastrar.");

        }

    }

    async function salvarEdicao() {

        if (!nome || !setor) {
            alert("Preencha todos os campos.");
            return;
        }

        try {

            await api.put(`/equipamentos/${editando}`, {
                nome,
                setor
            });

            limparFormulario();
            listarEquipamentos();

        } catch (error) {

            console.log(error);
            alert("Erro ao editar.");

        }

    }

    async function excluir(id) {

        if (!window.confirm("Deseja excluir este equipamento?")) {
            return;
        }

        try {

            await api.delete(`/equipamentos/${id}`);

            listarEquipamentos();

        } catch (error) {

            console.log(error);
            alert("Erro ao excluir.");

        }

    }

    function editar(equipamento) {

        setNome(equipamento.nome);
        setSetor(equipamento.setor);
        setEditando(equipamento.id);

    }

    function limparFormulario() {

        setNome("");
        setSetor("");
        setEditando(null);

    }

    return (

        <div className="container">

            <div className="layout">

                <div className="formulario">

                    <h2>Cadastro de Equipamentos</h2>

                    <input
                        type="text"
                        placeholder="Nome do equipamento"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Setor"
                        value={setor}
                        onChange={(e) => setSetor(e.target.value)}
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

                        equipamentos.map((equipamento) => (

                            <div
                                className="card"
                                key={equipamento.id}
                            >

                                <h3>{equipamento.nome}</h3>

                                <p>

                                    <strong>Setor:</strong> {equipamento.setor}

                                </p>

                                <div className="botoes">

                                    <button
                                        className="btn btnEditar"
                                        onClick={() => editar(equipamento)}
                                    >
                                        Editar
                                    </button>

                                    <button
                                        className="btn btnExcluir"
                                        onClick={() => excluir(equipamento.id)}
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