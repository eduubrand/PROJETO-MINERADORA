import { useState } from "react";

import Menu from "./components/Menu";

import Inicio from "./pages/Inicio";
import Equipamentos from "./pages/Equipamentos";
import Cidades from "./pages/Cidades";
import Funcionarios from "./pages/Funcionarios";
import Servicos from "./pages/Servicos";

function App() {

    const [pagina, setPagina] = useState("inicio");

    function tituloPagina() {

        switch (pagina) {

            case "inicio":
                return "Dashboard";

            case "equipamentos":
                return "Gerenciamento de Equipamentos";

            case "cidades":
                return "Gerenciamento de Cidades";

            case "funcionarios":
                return "Gerenciamento de Funcionários";

            case "servicos":
                return "Gerenciamento de Serviços";

            default:
                return "";

        }

    }

    return (

        <>

            <Menu setPagina={setPagina} />

            <main className="conteudo">

                <header className="topo">

                    <div>

                        <h1>{tituloPagina()}</h1>

                        <p>
                            Sistema de Controle da Mineradora
                        </p>

                    </div>

                    <div>

                        {new Date().toLocaleDateString("pt-BR")}

                    </div>

                </header>

                {

                    pagina === "inicio" && <Inicio />

                }

                {

                    pagina === "equipamentos" && <Equipamentos />

                }

                {

                    pagina === "cidades" && <Cidades />

                }

                {

                    pagina === "funcionarios" && <Funcionarios />

                }

                {

                    pagina === "servicos" && <Servicos />

                }

            </main>

        </>

    );

}

export default App;