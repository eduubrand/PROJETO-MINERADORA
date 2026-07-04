import { useEffect, useState } from "react";
import supabase from "../services/supabase";

export default function Inicio() {

    const [equipamentos, setEquipamentos] = useState(0);
    const [cidades, setCidades] = useState(0);
    const [funcionarios, setFuncionarios] = useState(0);
    const [servicos, setServicos] = useState(0);

    useEffect(() => {
        carregarDados();
    }, []);

    async function carregarDados() {

        const { count: totalEquipamentos } = await supabase
            .from("equipamentos")
            .select("*", { count: "exact", head: true });

        const { count: totalCidades } = await supabase
            .from("cidades")
            .select("*", { count: "exact", head: true });

        const { count: totalFuncionarios } = await supabase
            .from("funcionarios")
            .select("*", { count: "exact", head: true });

        const { count: totalServicos } = await supabase
            .from("servicos")
            .select("*", { count: "exact", head: true });

        setEquipamentos(totalEquipamentos || 0);
        setCidades(totalCidades || 0);
        setFuncionarios(totalFuncionarios || 0);
        setServicos(totalServicos || 0);

    }

    return (

        <div className="container">

            <div className="banner">

                <div>

                    <h2>Bem-vindo ao Sistema da Mineradora</h2>

                    <p>

                        Gerencie equipamentos, cidades,
                        funcionários e serviços em um único
                        ambiente.

                    </p>

                </div>

                <img
                    src="https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800"
                    alt="Mineradora"
                />

            </div>

            <div className="dashboard">

                <div className="dashboard-card">

                    <span>Equipamentos</span>

                    <h2>{equipamentos}</h2>

                </div>

                <div className="dashboard-card">

                    <span>Cidades</span>

                    <h2>{cidades}</h2>

                </div>

                <div className="dashboard-card">

                    <span>Funcionários</span>

                    <h2>{funcionarios}</h2>

                </div>

                <div className="dashboard-card">

                    <span>Serviços</span>

                    <h2>{servicos}</h2>

                </div>

            </div>

        </div>

    );

}