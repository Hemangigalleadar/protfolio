import React from 'react'

export default function Navbar() {
  return (
    
        <nav className="navbar navbar-expand-lg navbar-dark bg-secondary fixed-top">
        <div className="container">
          <a className="navbar-brand fw-5-bold" href="/">
            Hemangi 
          </a>

          <div>
            <ul className="navbar-nav d-flex flex-row gap-4">
              <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
              <li className="nav-item"><a className="nav-link" href="#skills">Skills</a></li>
              <li className="nav-item"><a className="nav-link" href="#projects">Projects</a></li>
              <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>
      </nav>
    
  )
}
