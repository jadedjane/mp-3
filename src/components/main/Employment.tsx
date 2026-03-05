import styled from "styled-components";

const StyledPage = styled.main``;

export default function Employment() {
    return (
        <StyledPage className="experience">
            <h1>Employment</h1>

            <ul>
                <li>
                    Research Assistant | Boston University | 2024–Present
                    <ul>
                        <li>Supported research on green finance and climate risk with data cleaning and analysis</li>
                        <li>Built small analysis workflows and documented results for the research team</li>
                    </ul>
                </li>

                <li>
                    Data Analyst Intern | CMoney (AI Department) | Summer 2024
                    <ul>
                        <li>Worked with large financial datasets; created preprocessing steps in Python and SQL</li>
                        <li>Assisted with feature engineering for predictive analytics experiments</li>
                    </ul>
                </li>

                <li>
                    Data Analyst Intern | Shang Hao Environmental Firm | 2024
                    <ul>
                        <li>Performed environmental data collection and basic statistical reporting</li>
                        <li>Collaborated with teammates to communicate findings in written summaries</li>
                    </ul>
                </li>
            </ul>
        </StyledPage>
    );
}
