import styled from "styled-components";

const StyledPage = styled.main`
   padding: 1rem;
`;

export default function References() {
    return (
        <StyledPage>
        <main className="references">
            <ul>
                <li>Professor John Smith | Boston University</li>
                <li>Dr. Emily Chen | Environmental Finance Research Lab</li>
                <li>Supervisor, CMoney AI Department</li>
            </ul>
        </main>
        </StyledPage>
    );
}