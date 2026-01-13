import { Routes, Route } from "react-router-dom";
import styled from "styled-components";
import Home from "./pages/Home";
import Receitas from "./pages/Receitas";
import ReceitaForm from "./pages/ReceitaForm";
import Despesas from "./pages/Despesas";
import DespesaForm from "./pages/DespesaForm";
import Header from "./components/Header";
import Footer from "./components/Footer";

const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const MainContent = styled.main`
  flex: 1;
`;

export default function App() {
  return (
    <AppContainer>
      <Header />
      <MainContent>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/receitas" element={<Receitas />} />
          <Route path="/receitas/nova" element={<ReceitaForm />} />
          <Route path="/receitas/editar/:id" element={<ReceitaForm />} />
          <Route path="/despesas" element={<Despesas />} />
          <Route path="/despesas/nova" element={<DespesaForm />} />
          <Route path="/despesas/editar/:id" element={<DespesaForm />} />
        </Routes>
      </MainContent>
      <Footer />
    </AppContainer>
  );
}
