import React from 'react'

export default function Project() {
  return (
    <div>
        <section id="projects" className="container py-5">
        <h1 className="text-center text-primary mb-5">Projects</h1>

        <div className="row">

          <div className="col-md-4">
            <div className="project-card">
              <h3>Weather App</h3>
              <p>React weather app using API.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="project-card">
              <h3>Calculator App</h3>
              <p>Modern calculator using React JS.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="project-card">
              <h3>Saree Website</h3>
              <p>E-commerce website with userside & admin.</p>
              
            </div>
          </div>

        </div>
      </section>
    </div>
  )
}
