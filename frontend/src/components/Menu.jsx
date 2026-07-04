export default function Menu({ setPagina }) {

    return (

        <aside className="menu">

            <div>

                <div className="logo">

                    <h1>MINERADORA</h1>

                    <p>Sistema de Gerenciamento</p>

                </div>

                <div className="menu-links">

                    <button onClick={() => setPagina("inicio")}>
                        Dashboard
                    </button>

                    <button onClick={() => setPagina("equipamentos")}>
                        Equipamentos
                    </button>

                    <button onClick={() => setPagina("cidades")}>
                        Cidades
                    </button>

                    <button onClick={() => setPagina("funcionarios")}>
                        Funcionários
                    </button>

                    <button onClick={() => setPagina("servicos")}>
                        Serviços
                    </button>

                </div>

            </div>

            <div className="rodape-menu">

                Desenvolvido por<br />

                Eduardo Brandão

            </div>

        </aside>

    );

}