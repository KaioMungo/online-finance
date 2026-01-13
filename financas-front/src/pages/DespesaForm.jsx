import { useEffect, useState } from "react";
import {
  addDespesa,
  getDespesaById,
  updateDespesa
} from "../services/despesas";
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";

const Form = styled.form`
  max-width: 500px;
  margin: 20px auto;
  background: white;
  padding: 20px;
  border-radius: 10px;
`;

const Input = styled.input`
  width: 100%;
  padding: 8px;
  margin: 6px 0;
`;

const Select = styled.select`
  width: 100%;
  padding: 8px;
  margin: 6px 0;
`;

const Button = styled.button`
  background: #e53935;
  color: white;
  padding: 10px;
  border: none;
  margin-top: 10px;
  border-radius: 6px;
  cursor: pointer;
`;

export default function DespesaForm() {
  const [form, setForm] = useState({
    descricao: "",
    valor: "",
    categoria: "",
    data: "",
    metodo_pagamento: "",
    status: "pago"
  });

  const { id } = useParams();
  const navigate = useNavigate();
  const editando = Boolean(id);

  useEffect(() => {
    if (editando) {
      carregarDespesa();
    }
  }, [id]);

  async function carregarDespesa() {
    try {
      const res = await getDespesaById(id);
      setForm(res.data);
    } catch (error) {
      console.error(error);
      alert("Erro ao carregar despesa");
    }
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.descricao || !form.valor || !form.data) {
      alert("Preencha descrição, valor e data");
      return;
    }

    try {
      if (editando) {
        await updateDespesa(id, form);
        alert("Despesa atualizada!");
      } else {
        await addDespesa(form);
        alert("Despesa criada!");
      }

      navigate("/despesas");
    } catch (error) {
      console.error(error);
      alert("Erro ao salvar despesa");
    }
  }

  return (
    <Form onSubmit={handleSubmit}>
      <h3>{editando ? "Editar Despesa" : "Nova Despesa"}</h3>

      <Input
        name="descricao"
        placeholder="Descrição"
        value={form.descricao}
        onChange={handleChange}
      />

      <Input
        name="valor"
        placeholder="Valor"
        value={form.valor}
        onChange={handleChange}
      />

      <Input
        name="categoria"
        placeholder="Categoria"
        value={form.categoria}
        onChange={handleChange}
      />

      <Input
        name="data"
        placeholder="DD-MM-YYYY"
        value={form.data}
        onChange={handleChange}
      />

      <Select
        name="metodo_pagamento"
        value={form.metodo_pagamento}
        onChange={handleChange}
      >
        <option value="">Método de pagamento</option>
        <option value="pix">PIX</option>
        <option value="cartao">Cartão</option>
        <option value="debito">Débito</option>
        <option value="dinheiro">Dinheiro</option>
      </Select>

      <Select name="status" value={form.status} onChange={handleChange}>
        <option value="pago">Pago</option>
        <option value="pendente">Pendente</option>
        <option value="agendado">Agendado</option>
      </Select>

      <Button type="submit">
        {editando ? "Salvar Alterações" : "Criar Despesa"}
      </Button>
    </Form>
  );
}
