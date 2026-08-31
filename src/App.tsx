import { useState } from "react";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";


function App() {

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });
  const toggleTheme = () => {
    setDarkMode(prev => {
      const newMode = !prev;
      localStorage.setItem("theme", newMode ? "dark" : "light");
      return newMode;
    });
  };

  return (
    <div className={`app ${darkMode ? "dark" : "light"}`}>
      <section id={"home"}>
        <Navbar darkMode={darkMode} toggleTheme={toggleTheme}/>
        <Home />
      </section>
      <section id={"about"}><About /></section>
      <section id={"projects"}><Projects /></section>
      <section id={"contact"}><Contact /></section>
      <footer className="text-sm leading-7 pb-5 text-center opacity-85">Built and designed by Sanchita Gupta.<br/>All rights reserved &copy;</footer>
    </div>
  )
}

export default App