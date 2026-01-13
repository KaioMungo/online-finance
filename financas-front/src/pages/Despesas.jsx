import { useEffect, useState } from "react";
import { getDespesas, deleteDespesa } from "../services/despesas";
import CardReceitaDespesa from "../components/CardReceitaDespesa";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const Container = styled.div`
  max-width: 900px;
  margin: 20px auto;
  padding: 0 16px;
`;

const Top = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
`;

export default function Despesas() {
  const [despesas, setDespesas] = useState([]);
  const navigate = useNavigate();

  //roda uma vez quando a página abre
  useEffect(() => {
    carregarDespesas();
  }, []);

  async function carregarDespesas() {
    try {
      const res = await getDespesas();
      setDespesas(res.data);
    } catch (error) {
      console.error(error);
      alert("Erro ao carregar despesas");
    }
  }

  async function handleDelete(id) {
    const confirmar = confirm("Deseja realmente excluir esta despesa?");
    if (!confirmar) return;

    try {
      await deleteDespesa(id);
      carregarDespesas(); // atualiza a lista
    } catch (error) {
      console.error(error);
      alert("Erro ao deletar despesa");
    }
  }

  return (
    <Container>
      <Top>
        <h2>Despesas</h2>
        <button style={{padding: 8, height: '35px', backgroundColor: '#0b5cff', color:'white', border:'none',borderRadius: '7px'}} onClick={() => navigate("/despesas/nova")}>
          Nova Despesa
        </button>
      </Top>

      <div style={{ display: "grid", gap: 10 }}>
        {despesas.map((d) => (
          <CardReceitaDespesa
            key={d.id}
            item={d}
            onEdit={(id) => navigate(`/despesas/editar/${id}`)}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </Container>
  );
}
