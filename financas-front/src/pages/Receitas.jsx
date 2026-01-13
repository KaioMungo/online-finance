import { useEffect, useState } from "react";
import { getReceitas, deleteReceita } from "../services/receitas";
import CardReceitaDespesa from "../components/CardReceitaDespesa";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const Container = styled.div` max-width:800px; margin:20px auto; padding:0 16px; `;
const Top = styled.div` display:flex; justify-content:space-between; margin-bottom:12px; `;

export default function Receitas(){
  const [receitas, setReceitas] = useState([]);
  const navigate = useNavigate();

  useEffect(()=> { carregar(); }, []);

  async function carregar(){
    try{
      const res = await getReceitas();
      setReceitas(res.data);
    } catch(e) { console.error(e); alert("Erro"); }
  }

  async function handleDelete(id){
    if(!confirm("Deseja realmente excluir?")) return;
    try{
      await deleteReceita(id);
      carregar();
    } catch(e){ console.error(e); alert("Erro ao deletar"); }
  }

  return (
    <Container>
      <Top>
        <h2>Receitas</h2>
        <div>
          <button style={{padding: 8, backgroundColor: '#0b5cff', color:'white', border:'none',borderRadius: '7px'}} onClick={() => navigate("/receitas/nova")}>Nova Receita</button>
        </div>
      </Top>

      <div style={{display:'grid', gap:10}}>
        {receitas.map(r => (
          <CardReceitaDespesa key={r.id} item={r} 
            onEdit={(id)=>navigate(`/receitas/editar/${id}`)}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </Container>
  );
}
