import React from 'react'
import { FaArrowUp } from 'react-icons/fa';
import { BiMailSend } from 'react-icons/bi';
import { motion } from 'framer-motion';

const heure = new Date().getHours(); // on recupere l'heure actuel
let salutation;

if (heure >=5 && heure <12) {
  salutation = "Bonjour";
} else if (heure >=12 && heure<18) {
  salutation = "Bon apres-midi" ;
} else {
  salutation = "Bonsoir";
}



const Hero = () => {
  return (
    <section className='hero-section'>
        <motion.h4 className='hero-label'
        initial={{opacity : 0, x:-70}}
        animate={{opacity : 1, x:0}}
        transition={{duration: 2.5}}>{salutation}, je suis</motion.h4>
        <motion.h1 className='hero-title'
        initial={{opacity : 0, x:-70}}
        animate={{opacity : 1, x:0}}
        transition={{duration: 2.5}}>Developpeur Frontend Createur de solution web modernes et <span className='hero-word'>performantes.</span></motion.h1>
        <motion.p className='hero-description'
        initial={{opacity : 0, x:-70}}
        animate={{opacity : 1, x:0}}
        transition={{duration: 2.5}}>Je transforme les idees en experience digitale rapides, accessibles et elegantes</motion.p>
        <motion.div className='hero-buttons'
        initial={{opacity : 0, x:-70}}
        animate={{opacity : 1, x:0}}
        transition={{duration: 2.5}}>
            <button className='projet-button'><span>Voir mes projets</span><FaArrowUp style={{transform :"rotate(90deg)"}}></FaArrowUp></button>
            <button className='contact-button'><span>Me contacter</span><BiMailSend style={{fontSize :"1rem"}}></BiMailSend></button>
        </motion.div>
     </section>
  )
}

export default Hero