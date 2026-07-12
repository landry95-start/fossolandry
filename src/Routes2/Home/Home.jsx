import React from 'react'
import { FaArrowUp } from 'react-icons/fa';
import { BiMailSend } from 'react-icons/bi';
import { motion } from 'framer-motion';
import './Home.css';
import { color } from 'framer-motion';
import Hero from '../Home/Hero';
import Feature from '../Home/Feature';
import About from '../Home/About';
import PageTransition from '../../PageTransition';

const Home = () => {
  return (
    <>
      <Hero />
      <Feature />
      <About />
    </>
  )
}

export default Home