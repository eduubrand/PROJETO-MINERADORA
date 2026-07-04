import { useEffect, useState } from "react";
import api from "../services/api";

export default function Funcionarios() {

    const [funcionarios, setFuncionarios] = useState([]);
    const [nome, setNome] = useState("");
    const [cargo, setCargo] = useState("");
    const [editando, setEditando] = useState(null);

    useEffect(() => {
        listarFuncionarios();
    }, []);

    async function listarFuncionarios() {

        try {

            const response = await api.get("/funcionarios");

            setFuncionarios(response.data);

        } catch (error) {

            console.log(error);

        }

    }

    async function cadastrar() {

        if (!nome || !cargo) {
            alert("Preencha todos os campos.");
            return;
        }

        try {

            await api.post("/funcionarios", {
                nome,
                cargo
            });

            limparFormulario();
            listarFuncionarios();

        } catch (error) {

            console.log(error);
            alert("Erro ao cadastrar.");

        }

    }

    async function salvarEdicao() {

        if (!nome || !cargo) {
            alert("Preencha todos os campos.");
            return;
        }

        try {

            await api.put(`/funcionarios/${editando}`, {
                nome,
                cargo
            });

            limparFormulario();
            listarFuncionarios();

        } catch (error) {

            console.log(error);
            alert("Erro ao editar.");

        }

    }

    async function excluir(id) {

        if (!window.confirm("Deseja excluir este funcionário?")) {
            return;
        }

        try {

            await api.delete(`/funcionarios/${id}`);

            listarFuncionarios();

        } catch (error) {

            console.log(error);
            alert("Erro ao excluir.");

        }

    }

    function editar(funcionario) {

        setNome(funcionario.nome);
        setCargo(funcionario.cargo);
        setEditando(funcionario.id);

    }

    function limparFormulario() {

        setNome("");
        setCargo("");
        setEditando(null);

    }

    return (

        <div className="container">

            <div className="layout">

                <div className="formulario">

                    <h2>Cadastro de Funcionários</h2>

                    <input
                        type="text"
                        placeholder="Nome"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Cargo"
                        value={cargo}
                        onChange={(e) => setCargo(e.target.value)}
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

                        funcionarios.length === 0 ?

                            <p>Nenhum funcionário cadastrado.</p>

                            :

                            funcionarios.map((funcionario) => (

                                <div
                                    key={funcionario.id}
                                    className="card"
                                >

                                    <h3>{funcionario.nome}</h3>

                                    <p>
                                        <strong>Cargo:</strong> {funcionario.cargo}
                                    </p>

                                    <div className="botoes">

                                        <button
                                            className="btn btnEditar"
                                            onClick={() => editar(funcionario)}
                                        >
                                            Editar
                                        </button>

                                        <button
                                            className="btn btnExcluir"
                                            onClick={() => excluir(funcionario.id)}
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