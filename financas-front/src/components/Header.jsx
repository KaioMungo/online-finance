import styled from "styled-components";
import { Link } from "react-router-dom";

const Bar = styled.header`
  background: #0b5cff;
  color: white;
  padding: 16px 24px;
  display:flex;
  justify-content: space-between;
  align-items:center;
`;

const Brand = styled.h1` font-size: 20px; margin:0;`;

const Nav = styled.nav` display:flex; gap:20px;`;

export default function Header(){
  return (
    <Bar>
      <Brand>Finanças</Brand>
      <Nav>
        <Link to="/">Dashboard</Link>
        <Link to="/receitas">Receitas</Link>
        <Link to="/despesas">Despesas</Link>
      </Nav>
    </Bar>
  );
}
