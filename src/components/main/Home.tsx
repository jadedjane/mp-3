import styled from "styled-components";

const StyledPage = styled.main``;

export default function Home() {
    return (
        <StyledPage className="home">
            <h1>Home</h1>

            <img src="/profile.jpg" alt="Jenny Yang" />

            <p>
                I’m a Computer Science undergraduate at Boston University with hands-on experience in
                data analysis and machine learning. I’m interested in applying computational methods to
                sustainability, climate risk, and green finance problems.
            </p>

            <p>
                This website is a React refactor of my MP-1 resume site. Use the navigation menu to explore
                my education, employment, projects, achievements, and references.
            </p>

            <h2>Focus Areas</h2>
            <ul>
                <li>Data engineering foundations: ETL, data cleaning, reproducible pipelines</li>
                <li>Applied ML: feature engineering, model evaluation, explainability</li>
                <li>Domain interest: climate risk modeling and sustainable finance</li>
            </ul>

            <h2>Currently</h2>
            <p>
                I’m building small tools (like the calculator on the Projects page) and practicing clean UI
                structure using React Router and styled-components.
            </p>
        </StyledPage>
    );
}