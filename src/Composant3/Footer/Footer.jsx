import React from 'react'
import { FaYoutube,FaFacebook,FaGithub } from 'react-icons/fa';
import { FaPaperPlane } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { Logo } from '../Header/Header';
import { useState } from 'react';
import "../Footer/Footer.css";

const Footer = () => {

    const[emailValue, setEmail]= useState("");

    function handelEmailChange(value) {
        setEmail(value);
    }

  return (
    <>
        <section className='footer-section'>
            <div className='footer-brand'>
                {<Logo className="footer-icon"/>}
                <p className='footer-descriptions'>Developpeur Frontend passionne par la creation des sites web modernes et performants</p>
            </div>
            <div className='footer-navigation'>
                <h4>Navigation</h4>
                <nav className='footer-links'>
                    <ul>
                        <li><Link to="/">Accueil</Link></li>
                        <li><Link to="/projets">Projets</Link></li>
                        <li><Link to="/experience">Experience</Link></li>
                        <li><Link to="/service">Services</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </nav>
            </div>
            <div className='footer-social'>
                <h4>Reseaux</h4>
                <nav className='footer-social-links'>
                    <ul>
                        <li><a href="https://www.facebook.com/?_rdr"><FaFacebook />Facebook</a></li>
                        <li><a href="https://www.youtube.com/"><FaYoutube />YouTube</a></li>
                        <li><a href="https://github.com/"><FaGithub />github</a></li>
                    </ul>
                </nav>
            </div>
            <div className='footer-newsletter'>
                <h4>Newsletter</h4>
                <p className='footer-text'>Recoit mes dernieres actualites et projets</p>
                <div className='email-send'>
                        <input type='email' value={emailValue} onChange={(e)=>{
                        handelEmailChange(e.target.value);
                    }} className='footer-input' placeholder='Email'/>
                </div>
            </div>
        </section>
    </>
  )
}

export default Footer;