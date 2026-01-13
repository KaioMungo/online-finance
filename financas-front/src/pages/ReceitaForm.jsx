import { useState, useEffect } from "react";
import { addReceita, getReceitaById, updateReceita } from "../services/receitas";
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";

const Form = styled.form` max-width:480px; margin:20px auto; background:#fff; padding:16px; border-radius:8px; `;
const Input = styled.input` width:100%; padding:8px; margin:6px 0; border-radius:6px; border:1px solid #ccc; `;
const Button = styled.button` padding:10px 14px; background:#0b5cff; color:white; border:none; border-radius:6px; cursor:pointer; `;

export default function ReceitaForm(){
  const [form, setForm] = useState({ descricao:'', valor:'', categoria:'', data:'' });
  const navigate = useNavigate();
  const { id } = useParams();
  const editando = Boolean(id);

  useEffect(() => {
    if(editando){
      (async ()=>{
        try{
          const res = await getReceitaById(id);
          setForm(res.data);
        } catch(e){ console.error(e); alert("Erro ao carregar"); }
      })()
    }
  }, [id]);

  function handleChange(e){ setForm({...form, [e.target.name]: e.target.value}); }

  async function handleSubmit(e){
    e.preventDefault();
    // validação simples
    if(!form.descricao || !form.valor || !form.data){
      alert("Preencha descrição, valor e data");
      return;
    }
    try{
      if(editando){
        await updateReceita(id, form);
        alert("Atualizado");
      } else {
        await addReceita(form);
        alert("Criado");
      }
      navigate("/receitas");
    } catch(e){ console.error(e); alert("Erro ao salvar"); }
  }

  return (
    <Form onSubmit={handleSubmit}>
      <h3>{editando ? "Editar Receita" : "Nova Receita"}</h3>
      <Input name="descricao" placeholder="Descrição" value={form.descricao} onChange={handleChange} />
      <Input name="valor" placeholder="Valor" value={form.valor} onChange={handleChange} />
      <Input name="categoria" placeholder="Categoria" value={form.categoria} onChange={handleChange} />
      <Input name="data" placeholder="DD-MM-YYYY" value={form.data} onChange={handleChange} />
      <Button type="submit">{editando ? "Salvar" : "Criar"}</Button>
    </Form>
  );
}
