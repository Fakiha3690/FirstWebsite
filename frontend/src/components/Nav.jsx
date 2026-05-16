import React from 'react'

export default function Nav({route,setRoute}){
  return (
    <header className="nav-wrap">
      <div className="brand" onClick={()=>setRoute('home')}>BrightCorp</div>
      <nav>
        <button className={route==='home'? 'active':''} onClick={()=>setRoute('home')}>Home</button>
        <button className={route==='about'? 'active':''} onClick={()=>setRoute('about')}>About</button>
        <button className={route==='contact'? 'active':''} onClick={()=>setRoute('contact')}>Contact</button>
      </nav>
    </header>
  )
}
