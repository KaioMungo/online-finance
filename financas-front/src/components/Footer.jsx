import styled from "styled-components"
import githubImg from "../assets/github.png"

const FooterContainer = styled.footer`
    background: #0b5cff;
    color: white;
    padding: 20px;
    display:flex;
    justify-content: center;
    align-items:center;
    gap: 16px;
`;

const TextInfo = styled.div`
    display: flex;
    flex-direction: column;
    
    h2 {
        font-size: 16px;
        margin: 0;
    }

    h3 {
        font-size: 12px;
        font-weight: normal;
        margin: 0;
        opacity: 0.9;
    }
`;

export default function Footer(){

    const nome = 'Kaio Mungo' 
    const complemento = 'Analise e Desenvolvimento de Sistemas'

    return(
        <FooterContainer>
            <a href="https://github.com/KaioMungo" target="_blank"><img src={githubImg} alt="github" style={{ height: "40px" }} /></a>
            <TextInfo>
                <h2>{nome}</h2>
                <h3>{complemento}</h3>
            </TextInfo>
        </FooterContainer>
    )
}