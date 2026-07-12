import React from 'react'
import { FaUser } from 'react-icons/fa';
import personne from '../../img/landry.jpeg'

const About = () => {
  return (
    <section className='about-section'>
        <div className='about-image'>
            <img src={personne} alt="Developpeur" />
        </div>
        <div className='about-content'>
            <h4 className='about-intro'>A propos de moi</h4>
            <h3 className='about-title'>Passionne par le developpement web</h3>
            <p className='about-desc'>
                Je suis un developpeur Fontend passionne avec un gout prononce pour la creation d'application
                web moderne, performantes et accessibles.
            </p>
            <p className='about-desc'>
                J'aime transformer les idees en interfaces intuitives et esthetiques en utilisant les
                meilleures technologies du web
            </p>
            <button className='about-button'>
                <span>En savoir plus</span>
                <FaUser className='about-user'/>
            </button>
        </div>
    </section>
  )
}

export default About