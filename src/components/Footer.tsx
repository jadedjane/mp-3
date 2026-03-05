import {Link} from "react-router";
import styled from "styled-components";

const StyledPage = styled.main`
   padding: 1%;
    width: 100%;

`;

export default function Footer() {
    return (
        <StyledPage>
        <footer>
            <p> All Rights Reserved by Jenny Yang <Link to= "Credits"> </Link> &#169;</p>
        </footer>
        </StyledPage>
  );
}