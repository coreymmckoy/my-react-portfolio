import "./App.css";
import Header from "./components/header";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/skills";
import Experience from "./components/experience";
import Footer from "./components/footer";

function App() {
  return (
    <>
      <Header />
      <main>
        <p>Full Stack Web Developer</p>
      </main>
      <nav>
      <a href="#about">
        <button>About Me</button>
    </a>

    <a href="#projects">
        <button>Projects</button>
    </a>

      <a href="#skills">
        <button>My Skills</button>
    </a>

      <a href="#experience">
        <button>Experience</button>
    </a>
    <a href="#footer">
        <button>Footer</button>
    </a>
      </nav>
  
    <About />
   
    <main>
            <p>I have been studying web development now for about three years.  What started as a simple curiousity of creating a webpage, turned into years of learning several different languages, frontend and backend, and becoming a full stack developer</p>        
    </main>

    <Projects />
    <main>
      <p>Here are some of the projects I have created</p>
    </main>

    <Skills />
    <main>
      <ul>
        <li>HTML</li>
        <li>Node.js</li>
        <li>Javascript</li>
        <li>Express</li>
        <li>CSS</li>
      </ul>
    </main>

<Experience />
<main>
  <p>Here is a list of some of my Experience</p>
  <ul>
    <li>Class Projects</li>
    <li>Previous Courswork</li>
    <li>Teamwork and Leadership Experience</li>
  </ul>
</main>

<Footer />
<main>
  <a href="https:github.com/coreymmckoy">My Github Link</a>
</main>

  </>
  );
}


 
export default App;