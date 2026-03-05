import styled from "styled-components";

const StyledPage = styled.main`
   padding: 1rem;
`;

export default function Achievements() {
    return(
        <StyledPage>
        <main className="achievements">
            <ul>
                <li>Dean’s List | Boston University | 2023–2024</li>
                <li>Undergraduate Research Assistant | Finance Department</li>
                <li>Data Science Project Showcase Finalist | 2024</li>
                <li>Python for Data Analysis Certification</li>
                <li>Member, Women in Computer Science</li>
            </ul>
        </main>
        </StyledPage>
    );
}