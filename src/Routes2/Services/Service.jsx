import React from 'react';
import "../Services/services.css"
import { FaClock, FaAward, FaCircle, FaPuzzlePiece, FaMedal, FaCode, FaShoppingCart, FaCheckCircle, FaPaintBrush } from 'react-icons/fa';


/*Tableau pour les differents ser*/

const serviceData = [
  {
    id : 1,
    icon : FaCode ,
    title : "Developpement web",
    description : "Creation de sites et application web",
    features : [
      "Sites vitrines",
      "Applications web",
      "Interfaces sur-mesure"
    ]
  },
  {
    id: 2,
    icon: FaShoppingCart,
    title: "Sites E-commerce",
    description: "Boutiques en ligne sécurisées et optimisées pour convertir vos visiteurs.",
    features: [
      "Boutiques WooCommerce",
      "Paiement sécurisé",
      "Gestion des produits"
    ]
  },
  {
    id: 3,
    icon: FaPaintBrush,
    title: "UI/UX Design",
    description: "Conception d'interfaces intuitives et experience utilisateur engageantes.",
    features: [
      "Maquettes UI",
      "Prototypage",
      "Experience utilisateur"
    ]
  }
];


const Service = () => {
  return (
    <section className='service-section'>
        <div className='service-header'>
          <h1>Mes <span style={{color : '#7c3aed'}}>services</span></h1>
          <p>J'accompagne les entreprises et les particuliers dans la conception de solution digitale
            modernes, performante et sur-mesure.
          </p>
        </div>

        <div className='service-feature'>
          <div className='fe-service'>
            <FaAward className='feature-icon'/>
            <p>Qualite et precision</p>
          </div>
          <div className='fe-service'>
            <FaClock className='feature-icon'/>
            <p>Respect des delais</p>
          </div>
          <div className='fe-service'>
            <FaPuzzlePiece className='feature-icon'/>
            <p>Solution sur-mesure</p>
          </div>
          <div className='fe-service'>
            <FaMedal className='feature-icon'/>
            <p>Satisfaction garantie</p>
          </div>
        </div>

        <div className='service-card'>
          {serviceData.map((service)=>(
              <div className='card-content'>
                <service.icon className='card-icon'/>
                <h3 className='card-title'>{service.title}</h3>
                <p className='card-description'>{service.description}</p>
                <ul className='service-list'>
                  {service.features.map((feature)=>(
                    <li><FaCheckCircle/>{feature}</li>
                  ))}
                </ul>
              </div>
          ))}
        </div>
        
         
    </section>
  )
}

export default Service

/*

Pour ton projet

Tu peux te concentrer sur 3 versions :

Desktop : à partir de 1024 px
Tablette : entre 768 px et 1023 px
Mobile : en dessous de 375 px

C'est largement suffisant pour un portfolio.

*/