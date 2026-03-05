import Header from "./components/Header.tsx";
import Footer from "./components/Footer.tsx";
import Nav from "./components/Nav";
import {createBrowserRouter, RouterProvider, Route, Routes} from "react-router";
import Home from "./components/main/Home.tsx";
import Education from "./components/main/Education.tsx";
import Projects from "./components/main/Projects.tsx";
import References from "./components/main/References.tsx";
import Employment from "./components/main/Employment.tsx";
import Achievements from "./components/main/Achievements.tsx";
import styled from "styled-components";

const StyledWrapper=styled.div`
    width: 80vw;
    margin: 2% auto;
    padding: 2% auto;

`;

const StyledContainer=styled.div`
    width: 100%;
    display: flex;
    flex-direction: row;

    @media screen and (max-width: 800px) {
        flex-direction: column;
    }
`;

function Root() {
  return (
        <StyledWrapper>
            <Header/>
            <StyledContainer>
                <Nav />
                <Routes>
                    <Route
                        path={"/"}
                        element={<Home/>}
                    />
                    <Route
                        path="/achievements"
                        element={<Achievements />}
                    />

                    <Route
                        path="/education"
                        element={<Education />}
                    />

                    <Route
                        path="/employment"
                        element={<Employment />}
                    />

                    <Route
                        path="/projects"
                        element={<Projects />}
                    />

                    <Route
                        path="/references"
                        element={<References />}
                    />
                </Routes>
            </StyledContainer>
            <Footer />
        </StyledWrapper>
  );
}

const router=createBrowserRouter(
    [{path:"*", Component:Root}]
)

export default function App(){
  return(
      <>
        <RouterProvider router={router} />
      </>
  )
}
