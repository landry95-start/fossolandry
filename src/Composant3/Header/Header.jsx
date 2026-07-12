import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom';
import { FaYoutube,FaFacebook,FaGithub, FaLinkedin } from 'react-icons/fa';
import { BiLogoReact } from "react-icons/bi";
import { FaBars, FaSun, FaMoon} from 'react-icons/fa';
import { FaTimes } from 'react-icons/fa';
import "./Header.css";
import { color } from 'framer-motion';

const Header = ({theme, setTheme}) => {
    const [open, setOpen] = useState(false);

  return (
    <header>
        <Logo />
        <div className= {open ? 'mobile-menu active' : 'mobile-menu'}>
            <nav className={open ? "nav-links active" : "nav-links"}>
                <ul>
                    <li><NavLink to="/" className={({isActive})=> isActive ? "nav_link active" : "nav_link"}>Accueil</NavLink></li>
                    <li><NavLink to="/projets" className={({isActive})=> isActive ? "nav_link active" : "nav_link"}>Projects</NavLink></li>
                    <li><NavLink to="/experience" className={({isActive})=> isActive ? "nav_link active" : "nav_link"}>Experience</NavLink></li>
                    <li><NavLink to="/service" className={({isActive})=> isActive ? "nav_link active" : "nav_link"}>Services</NavLink></li>
                    <li><NavLink to="/contact" className={({isActive})=> isActive ? "nav_link active" : "nav_link"}>Contact</NavLink></li>
                </ul>
            </nav>
            <nav className='social-links'>
                <ul>
                    <li><a href="https://www.facebook.com/?_rdr"><FaFacebook /></a></li>
                    <li><a href="https://www.linkedin.com/feed/"><FaLinkedin /></a></li>
                    <li><a href="https://github.com/"><FaGithub /></a></li>
                    <button className='button-Mode' onClick={()=>{
                        if (theme==="dark") {
                            setTheme("light");
                        } else {
                            setTheme("dark");
                        }
                    }}>
                        {theme === "dark" ? <FaMoon className='dark-logo'/> : <FaSun className='dark-logo'/>}
                    </button>
                </ul>
            </nav>
        </div>
        <button className='menu-amberger' onClick={()=> setOpen(!open)}>
            {open ? <FaTimes /> : <FaBars/>}
        </button>
    </header>
  )
}

export function Logo() {
    return (
        <>
            <h4 className='logo'>
                <span className='dev'>Lan</span>
                <span className='folio'>Dry</span>
            </h4>
        </>
    )
}


export default Header;


