import React from 'react'

const projects = [
  {name:'AI Resume Matcher', details:'Parses resumes and ranks candidates against job descriptions using NLP and ML.'},
  {name:'Company Insights', details:'Aggregates company ratings, growth signals and hiring trends.'},
  {name:'Interview Prep', details:'Adaptive question bank and mock interview scoring.'}
]

export default function About(){
  return (
    <section className="about container">
      <h1>About BrightCorp</h1>
      <p>BrightCorp builds intelligent hiring tools that connect talent with opportunity. We combine data, ML, and human-centered design to simplify the hiring journey.</p>

      <h2>Our Mission</h2>
      <p>To make job discovery smarter, fairer, and faster.</p>

      <h2>Team & Values</h2>
      <ul>
        <li>Data-driven decisions</li>
        <li>User-first design</li>
        <li>Transparency and fairness</li>
      </ul>

      <h2>Projects & Case Studies</h2>
      <div className="projects">
        {projects.map((p,idx)=> (
          <div className="project" key={idx}>
            <h3>{p.name}</h3>
            <p>{p.details}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
