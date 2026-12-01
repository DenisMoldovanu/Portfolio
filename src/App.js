import React, { useEffect } from "react";
import Header from "./components/navbar/Header";
import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import Services from "./components/services/Services";
import Portfolio from "./components/portfolio/Portfolio";
import Qualification from "./components/qualification/Qualification";
import Footer from "./components/footer/Footer";
import "./assets/styles/main.scss";
import AOS from "aos";
import "aos/dist/aos.css";

const YEARS_OF_EXPERIENCE = 5;

function App() {
    useEffect(() => {
        AOS.init({
            duration: 800,
            once: true,
            offset: 100,
        });
    }, []);

    return (
        <div className="App">
            <Header />
            <Hero yearsOfExperience={YEARS_OF_EXPERIENCE} />
            <div className="container">
                <About yearsOfExperience={YEARS_OF_EXPERIENCE} />
                <Qualification />
                <Services />
                <Portfolio />
            </div>
            <Footer />
        </div>
    );
}

export default App;
