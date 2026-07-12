import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaPaperPlane } from 'react-icons/fa';

const Banner = () => {
  return (
    <section className='banner-section'>
        <div className='banner-content'>
            <div className='banner-bg'>
                <FaPaperPlane className='banner-icon'/>
                <div className='banner-body'>
                    <h3 className='banner-title'>Vous avez un projet en tete ?</h3>
                    <p className='banner-desc'>Je suis disponible pour discuter de vos projets et vous aider a les concretiser
                        avec des solutions modernes et performantes.
                    </p>
                </div>
            </div>
            <Link to="/contact" className='banner-btn'>
                Demarrons une discussions
            </Link>
        </div>
    </section>
  )
}

export default Banner; 