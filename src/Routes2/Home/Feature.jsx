import React from 'react'
import { FaBolt, FaCode, FaPaintBrush, FaLaptopCode } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Feature = () => {
  return (
    <section className='feature-section'>
        <motion.div className='fe-box' 
        initial={{opacity : 0, y:40}}
        animate={{opacity : 1, y:0}}
        transition={{duration: 1}}>
            <FaBolt className='fe-logo' />
            <div className='fe-card'>
                <h4 className='fe-card_title'>Rapide</h4>
                <p className='fe-card_desc'>Des sites optimises pour des performances elevees</p>
            </div>
        </motion.div>
        <motion.div className='fe-box'
        initial={{opacity : 0, y:60}}
        animate={{opacity : 1, y:0}}
        transition={{duration: 2}}>
            <FaLaptopCode className='fe-logo' />
            <div className='fe-card'>
                <h4 className='fe-card_title'>Responsive</h4>
                <p className='fe-card_desc'>Une experience parfaite sur tous les appareils</p>
            </div>
        </motion.div>
        <motion.div className='fe-box'
        initial={{opacity : 0, y:60}}
        animate={{opacity : 1, y:0}}
        transition={{duration: 3}}>
            <FaCode className='fe-logo' />
            <div className='fe-card'>
                <h4 className='fe-card_title'>Code propre</h4>
                <p className='fe-card_desc'>Un code maintenable structuree et reutilisable</p>
            </div>
        </motion.div>
        <motion.div className='fe-box'
        initial={{opacity : 0, y:60}}
        animate={{opacity : 1, y:0}}
        transition={{duration: 4}}>
            <FaPaintBrush className='fe-logo' />
            <div className='fe-card'>
                <h4 className='fe-card_title'>Design modernes</h4>
                <p className='fe-card_desc'>Des interfaces elegantes et centrees utilisateur</p>
            </div>
        </motion.div>
    </section>
  )
}

export default Feature;