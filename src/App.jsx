
import React from "react";
import { BrowserRouter, Routes, Route,useLocation,useNavigate } from "react-router-dom";
import "./App.css";
import { useEffect } from "react";
import ProjectDetails from "./Pages/ProjectDetils";
import Projects from "./Pages/Projects";
import Navbar from "./Components/Navbar";
import Homepage from "./Pages/Home";
import Quote from "./Pages/Quote";
import About from "./Pages/About";
import Process from "./Pages/Process";
import Cricket from "./Pages/Cricket";
import Services from './Pages/Services'
// function Services() {
//   return <h1>Infrastructure Services</h1>;
// }

// function Projects() {
//   return <h1>Our Projects</h1>;
// }

// function Process() {
//   return <h1>Our Process</h1>;
// }
function RefreshToHome() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleRefresh = () => {
      navigate("/", { replace: true });
    };

    window.addEventListener("beforeunload", handleRefresh);

    return () => {
      window.removeEventListener("beforeunload", handleRefresh);
    };
  }, [navigate]);

  return null;
}
function App() {
  return (
    <BrowserRouter>
      <RefreshToHome />
      <Navbar />

      <Routes>
        
        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects/:slug" element={<ProjectDetails />} />
        <Route path="/quote" element={<Quote />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/process" element={<Process />} />
     <Route path="/projects/cricket" element={<Cricket />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
