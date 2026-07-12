import React from 'react'
import { useState } from 'react';
import img1 from '../../img/carnet.jpeg';
import img2 from '../../img/foire.png';
import img3 from '../../img/Nike.png';
import img4 from '../../img/concours.png';

const caterogies = [
    'Tous',
    'React',
    'Next.js',
    'Full Satck',
    'UI/UX',
    'API',
    'Autres'
  ];

const ProjectsList = [
    {
      id : 1, image : img1 ,title : 'TaskFlow', description : 'Application de carnet de sante numerique pour patient',
      technologie1 : 'React', technologie2 : 'Css', technologie3 : 'Node', category : 'React'
    },
    {
      id : 2, image : img2 ,title : 'CraftHub', description : 'Application de Foire artisanale qui pour artisant et visiteur',
      technologie1 : 'React', technologie2 : 'Css', technologie3 : 'Next', category : 'React'
    },
    {
      id : 3, image : img3 ,title : 'Nike', description : 'Application de vente de chaussures en ligne',
      technologie1 : 'React', technologie2 : 'Css', technologie3 : 'Node', category : 'React'
    },
    {
      id : 4, image : img4 ,title : 'Concours', description : 'Application pour s\'inscrire aux concours en ligne',
      technologie1 : 'React', technologie2 : 'Css', technologie3 : 'Node', category : 'React'
    },
    {
      id : 5, image : img1 ,title : 'TaskFlow', description : 'Application de carnet de sante numerique pour patient',
      technologie1 : 'React', technologie2 : 'Css', technologie3 : 'Node', category : 'React'
    },
    {
      id : 6, image : img1 ,title : 'TaskFlow', description : 'Application de carnet de sante numerique pour patient',
      technologie1 : 'React', technologie2 : 'Css', technologie3 : 'Node', category : 'React'
    },
    {
      id : 7, image : img2 ,title : 'CraftHub', description : 'Application de Foire artisanale qui pour artisant et visiteur',
      technologie1 : 'React', technologie2 : 'Css', technologie3 : 'Next', category : 'React'
    },
    {
      id : 8, image : img1 ,title : 'TaskFlow', description : 'Application de carnet de sante numerique pour patient',
      technologie1 : 'React', technologie2 : 'Css', technologie3 : 'Node', category : 'React'
    }
  ];


const Feature = () => {

  const [activeFilter, setActiveFilter] = useState('Tout');

  const filteredProjets = ProjectsList.filter(project => (
    project.category === activeFilter || activeFilter === 'Tout'
  ));

  return (
    <section className='projets-gallery'>
        <div className='projets-gallery-filter'>
          {caterogies.map(category =>(
            <button key={category} className='category-btn'>{category}</button>
          ))}
        </div>
        <section className='projects-gallery-grid'>
          {ProjectsList.map(item => (
            <div className='card' key={item.id}>
              <div className='card-image'>
                <img src={item.image} alt="img1" />
              </div>
              <div className='card-content'>
                <h4 className='card-title'>{item.title}</h4>
                <p className='card-description'>{item.description}</p>
              </div>
              <div className='card-button'>
                <button>{item.technologie1}</button>
                <button>{item.technologie2}</button>
                <button>{item.technologie2}</button>
              </div>
            </div>
          ))}
        </section>
    </section>
  )
}

export default Feature