import React from 'react'
import Nav from './components/Nav'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'

export default function App(){
  const [route, setRoute] = React.useState('home')
  return (
    <div className="app-root">
      <Nav route={route} setRoute={setRoute} />
      <main>
        {route === 'home' && <Home />}
        {route === 'about' && <About />}
        {route === 'contact' && <Contact />}
      </main>
      <footer className="site-footer">© {new Date().getFullYear()} BrightCorp</footer>
    </div>
  )
}
