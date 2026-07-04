import { useEffect, useState } from "react";
import api from "../services/api";

export default function Cidades() {

    const [cidades, setCidades] = useState([]);
    const [nome, setNome] = useState("");
    const [editando, setEditando] = useState(null);

    useEffect(() => {
        listarCidades();
    }, []);

    async function listarCidades() {

        try {

            const response = await api.get("/cidades");

            setCidades(response.data);

        } catch (error) {

            console.log(error);

        }

    }

    async function cadastrar() {

        if (!nome) {
            alert("Digite o nome da cidade.");
            return;
        }

        try {

            await api.post("/cidades", {
                nome
            });

            limparFormulario();
            listarCidades();

        } catch (error) {

            console.log(error);
            alert("Erro ao cadastrar.");

        }

    }

    async function salvarEdicao() {

        if (!nome) {
            alert("Digite o nome da cidade.");
            return;
        }

        try {

            await api.put(`/cidades/${editando}`, {
                nome
            });

            limparFormulario();
            listarCidades();

        } catch (error) {

            console.log(error);
            alert("Erro ao editar.");

        }

    }

    async function excluir(id) {

        if (!window.confirm("Deseja excluir esta cidade?")) {
            return;
        }

        try {

            await api.delete(`/cidades/${id}`);

            listarCidades();

        } catch (error) {

            console.log(error);
            alert("Erro ao excluir.");

        }

    }

    function editar(cidade) {

        setNome(cidade.nome);
        setEditando(cidade.id);

    }

    function limparFormulario() {

        setNome("");
        setEditando(null);

    }

    return (

        <div className="container">

            <div className="layout">

                <div className="formulario">

                    <h2>Cadastro de Cidades</h2>

                    <input
                        type="text"
                        placeholder="Nome da cidade"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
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

                        cidades.length === 0 ?

                            <p>Nenhuma cidade cadastrada.</p>

                            :

                            cidades.map((cidade) => (

                                <div
                                    key={cidade.id}
                                    className="card"
                                >

                                    <h3>{cidade.nome}</h3>

                                    <div className="botoes">

                                        <button
                                            className="btn btnEditar"
                                            onClick={() => editar(cidade)}
                                        >
                                            Editar
                                        </button>

                                        <button
                                            className="btn btnExcluir"
                                            onClick={() => excluir(cidade.id)}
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