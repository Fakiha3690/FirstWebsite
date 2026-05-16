import React from 'react'

const sampleProjects = [
  {title:'AI Resume Matcher', img:'https://source.unsplash.com/collection/190727/800x600', desc:'Smart parsing and match scoring.'},
  {title:'Company Insights', img:'https://source.unsplash.com/collection/1114848/800x600', desc:'Recruiter analytics dashboard.'},
  {title:'Salary Forecast', img:'https://source.unsplash.com/collection/1163637/800x600', desc:'Salary trends and predictions.'}
]

export default function Home(){
  return (
    <section className="home container">
      <div className="hero">
        <div>
          <h1>Smart Job Search, Brilliant Matches</h1>
          <p>Discover jobs that fit your profile using intelligent matching and curated company insights.</p>
        </div>
        <img src="https://source.unsplash.com/featured/?office,team" alt="team" />
      </div>

      <h2 className="section-title">Featured Projects</h2>
      <div className="cards-row">
        {sampleProjects.map((p,i)=> (
          <article key={i} className="card">
            <div className="card-media" style={{backgroundImage:`url(${p.img})`}} />
            <div className="card-body">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          </article>
        ))}
      </div>

      <h2 className="section-title">Sliding Highlights</h2>
      <div className="slider">
        <div className="slider-track">
          {[1,2,3,4,5].map(i=> (
            <div className="slide" key={i}>
              <img src={`https://source.unsplash.com/random/600x400?sig=${i}&job`} alt="slide" />
              <div className="slide-caption">Insight {i}</div>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}
