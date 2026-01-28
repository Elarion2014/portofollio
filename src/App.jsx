import "./App.css";
import { useState, useEffect } from "react"; // Combine imports for cleaner code
import Header from "./components/Header/Header.jsx";
import LoadingSpinner from "./components/AnimationLoader/Animation.jsx";
import About from "./components/About/About.jsx";
// import Contact from "./components/Sections/Contact/Contact.jsx";
import Project from "./components/Sections/Project/Project.jsx";
import SkillCard from "./components/Sections/Skills/Skills.jsx";
import Service from "./components/Sections/Services/Services.jsx"; // Fixed case to match others
import Footer from "./components/Footer/Footer.jsx";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay (e.g., 3 seconds) on page reload
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    // Cleanup timer
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative " > {/* Wrap everything in a div to avoid JSX error */}
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <main>
          <Header />
          <About />
          <Project />
          <SkillCard />
          {/* <Contact /> */}
          <Service />
          <Footer />
        </main>
      )}
    </div>
  );
}

export default App;