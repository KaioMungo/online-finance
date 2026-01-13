import styled from "styled-components";

const CardContainer = styled.div`
  background: white;
  padding: 12px;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.06);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export default function CardReceitaDespesa({ item, onEdit, onDelete }) {
  return (
    <CardContainer>
      <div>
        <strong>{item.descricao}</strong>
        <div>{item.categoria} • {item.data}</div>
      </div>

      <div style={{ textAlign: "right" }}>
        <div>R$ {item.valor}</div>

        <div style={{ marginTop: 6 }}>
          <button onClick={() => onEdit(item.id)}>Editar</button>
          <button onClick={() => onDelete(item.id)} style={{ marginLeft: 6 }}>
            Excluir
          </button>
        </div>
      </div>
    </CardContainer>
  );
}
