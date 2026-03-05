import styled from "styled-components";

const StyledPage = styled.main``;

export default function Education() {
    return (
        <StyledPage className="education">
            <h1>Education</h1>

            <ul>
                <li>B.A. in Computer Science | Boston University | Expected May 2026</li>
                <li>Relevant coursework: Data Structures, Databases, Machine Learning, Web Development</li>
                <li>Tools: Python, SQL, Git, React/TypeScript</li>
            </ul>

            <h2>Highlights</h2>
            <p>
                My coursework emphasizes both software engineering fundamentals and applied data/ML work.
                I’m especially interested in projects where technical decisions directly affect real-world outcomes.
            </p>

            <h2>Selected Skills</h2>
            <ul>
                <li>Programming: Python, Java, TypeScript</li>
                <li>Data: pandas, SQL querying, visualization</li>
                <li>Web: React components, routing, styling</li>
            </ul>
        </StyledPage>
    );
}