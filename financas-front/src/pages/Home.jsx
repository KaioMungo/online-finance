import { useEffect, useState } from "react";
import styled from "styled-components";
import { getReceitas } from "../services/receitas";
import { getDespesas } from "../services/despesas";
import CardReceitaDespesa from "../components/CardReceitaDespesa";
import { useNavigate } from "react-router-dom";


const Container = styled.div` max-width:1000px; margin:20px auto; padding:0 16px; `;
const Top = styled.div` display:flex; gap:16px; margin-bottom:20px; `;
const Box = styled.div` background:#fff; padding:16px; border-radius:8px; flex:1; `;

export default function Home(){
  const [receitas, setReceitas] = useState([]);
  const [despesas, setDespesas] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    carregar();
  }, []);

  async function carregar(){
    try{
      const [rRes, dRes] = await Promise.all([getReceitas(), getDespesas()]);
      setReceitas(rRes.data);
      setDespesas(dRes.data);
    } catch(err){
      console.error(err);
      alert("Erro ao carregar dados");
    }
  }

  const total = arr => arr.reduce((s, i) => s + Number(i.valor), 0);
  const totalReceitas = total(receitas);
  const totalDespesas = total(despesas);
  const saldo = totalReceitas - totalDespesas;

  
  const ultimas = [...receitas.map(r=>({...r, tipo:'receita'})), ...despesas.map(d=>({...d, tipo:'despesa'}))]
    .sort((a,b)=> new Date(b.data) - new Date(a.data))
    .slice(0, 6);

  return (
    <Container>
      <Top>
        <Box>
          <h3>Receitas</h3>
          <h2>R$ {totalReceitas.toFixed(2)}</h2>
          <button style={{padding: 8, backgroundColor: '#0b5cff', color:'white', border:'none',borderRadius: '7px'}} onClick={() => navigate("/receitas")}>Ver Receitas</button>
        </Box>
        <Box>
          <h3>Despesas</h3>
          <h2>R$ {totalDespesas.toFixed(2)}</h2>
          <button style={{padding: 8, backgroundColor: '#0b5cff', color:'white', border:'none',borderRadius: '7px'}} onClick={() => navigate("/despesas")}>Ver Despesas</button>
        </Box>
        <Box>
          <h3>Saldo</h3>
          <h2>R$ {saldo.toFixed(2)}</h2>
        </Box>
      </Top>

      <div>
        <h3>Últimas movimentações</h3>
        <div style={{ display:'grid', gap:10 }}>
          {ultimas.map(item => (
            <CardReceitaDespesa key={`${item.tipo}-${item.id}`} item={item}
              onEdit={(id) => navigate(item.tipo === 'receita' ? `/receitas/editar/${id}` : `/despesas/editar/${id}`)}
              onDelete={() => alert('Use a página específica para deletar')}
            />
          ))}
        </div>
      </div>
    </Container>
  );
}
