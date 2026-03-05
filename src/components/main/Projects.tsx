import styled from "styled-components";

const StyledPage = styled.main`
   padding: 1rem;
`;

import Calculator from "../calculator/Calculator";

export default function Projects() {
    return (
        <StyledPage>
        <main className="projects">
            <div className="project">
                <ul>
                    <li>
                        <a href="https://github.com/janeisjaded/Error-Detection-in-Radiation-Oncology">
                            Cancer Treatment Detection
                        </a>
                    </li>
                    <li>
                        <a href="https://github.com/janeisjaded/Data-Center-Development-Analysis.git">
                            Data Center Development Analysis
                        </a>
                    </li>
                </ul>
            </div>

            <Calculator />
        </main>
        </StyledPage>
    );
}