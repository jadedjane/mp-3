import styled from "styled-components";

const StyledPage = styled.main`
   padding: 1%;
    width: 100%;

`;

import {Link} from "react-router";

export default function Nav() {
    return (
        <StyledPage>
        <nav>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/education">Education</Link></li>
                <li><Link to="/employment">Employment</Link></li>
                <li><Link to="/projects">Projects</Link></li>
                <li><Link to="/achievements">Achievements</Link></li>
                <li><Link to="/references">References</Link></li>
            </ul>
        </nav>
        </StyledPage>
    );
}