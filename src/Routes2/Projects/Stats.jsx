import { number } from 'framer-motion';
import React from 'react'
import { FaCode, FaRocket, FaCalendarAlt, FaHeart } from 'react-icons/fa';


const statistiques = [

    {id : 1, icon : <FaCode/>, number : "15+", title: "Projets realises"},
    {id : 2, icon : <FaCalendarAlt/>, number : "3+", title: "Annee d'experience"},
    {id : 3, icon : <FaRocket/>, number : "10+", title: "Technologies maitrisees"},
    {id : 4, icon : <FaHeart/>, number : "100%", title: "Clients satisfaits"}

];

const Stats = () => {
  return (
    <section className='stats-section'>
        <div className='stat-content'>
            {statistiques.map((stat)=>(
                <div className='stat-card' key={stat.id}>
                    <div className='stat-icon'>{stat.icon}</div>
                    <div>
                        <h4 className='stat-number'>{stat.number}</h4>
                        <p className='stat-description'>{stat.title}</p>
                    </div>
                </div>
            ))}
       </div>
    </section>
  )
}

export default Stats