import React from 'react'

export default function Skill() {
  return (
    <div>
       <section id="skills" className="container py-5">
        <h1 className="text-center text-primary mb-5">My Skills</h1>

        <div className="row">
          <div className="col-md-3">
            <div className="skill-card">HTML</div>
          </div>

          <div className="col-md-3">
            <div className="skill-card">CSS</div>
          </div>

          <div className="col-md-3">
            <div className="skill-card">Bootstrap</div>
          </div>

          <div className="col-md-3">
            <div className="skill-card">React JS</div>
          </div>
        </div>
      </section>

    </div>
  )
}
