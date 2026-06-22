
import './App.css';
import my from './image/cute-girl-dp.webp'
import Navbar from './navbar';
import Footer from './footer.js'; 
import About from './about.js';
import Contact from './contact.js';
import Project from './project.js';
import Skill from './skill.js';


function App() {
  return (
    <>
    <body>
    <section className="hero">
        <div className="container text-center">
          <img src={my} alt="" className="profile-img"
          />

          <h1>Hello, I'm
             {/* <span className='text-dark'>Hemangi</span> */}
               <br/><span className="drop-name">
    <span>H</span>
    <span>e</span>
    <span>m</span>
    <span>a</span>
    <span>n</span>
    <span>g</span>
    <span>i</span>
  </span>
             </h1>
          <br/>

          <h3>Frontend Developer | React JS Developer</h3>

          <p>
            Passionate about building modern, responsive and beautiful web
            applications.
          </p>
          <br/>

          <button className="btn btn-dark btn-md mt-3">
            Download Resume
          </button>
        </div>
      </section>

      <Navbar/>
      <About/>
      <Skill/>
      <Project/>
      <Contact/>
      <Footer/>
    
    </body>
    </>
  );
}

export default App;
