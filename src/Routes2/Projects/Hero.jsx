import React from 'react'
import "../Projects/projets.css"
import { FaReply, FaArrowRight } from 'react-icons/fa'
import { NavLink } from 'react-router-dom'


const Hero = () => {
  return (
    <section className='projets-section'>
        <h3 className='projet-subtile'>Projets</h3>
        <h1 className='Projets-title'> <span className='mes'>Mes</span> projets </h1>
        <p className='projects-description'>Decouvrez une selection de mes realisations. Des applications modernes, performantes et pensees pour
          offrir la meilleure experience utilisateur.
        </p>
        <div className='project-hero-actions'>
          <button className='projets-hero-btn'><NavLink to="/contact">Discutons de mes projets</NavLink><FaArrowRight/></button>
          <button className='projets-hero-btn2'onClick={()=>{
              const link = document.createElement("a");
              link.href = "/fosso (5).pdf";
              link.download = "fosso (5).pdf";
              link.click();
            }}><span>Voir mon CV</span><FaReply/>
          </button>
        </div>
    </section>
  )
}

export default Hero