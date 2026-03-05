import styled from "styled-components";

const StyledPage = styled.main`
   padding: 1%;
    width: 100%;
`;

export default function Header() {
    return (
        <StyledPage>
        <header>
            <h1>Jenny's Resume</h1>
            <p>An online website showcasing Jenny's career objective and goals</p>
        </header>
        </StyledPage>
    );
}