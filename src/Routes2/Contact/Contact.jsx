import React from 'react'
import '../Contact/contact.css'
import { FaPaperPlane, FaPhoneAlt, FaEnvelope, FaMapMarkedAlt } from 'react-icons/fa';


const infos = [
  {id : 1, logo : <FaEnvelope/>,title : 'WhatsApp', context : '6 89 09 05 81'},
  {id : 2, logo : <FaPhoneAlt/>,title : 'Telephone', context : '6 83 61 88 26'},
  {id : 3, logo : <FaMapMarkedAlt/>,title : 'Localisation', context : 'Yaounde, cameroun'},
  {id : 4, logo : <FaMapMarkedAlt/>,title : 'LinkedIn', context : 'https://www.linkedin.com/feed/'}
]

const Contact = () => {
  return (
    <section className='contact'>
      <div className='contact-header'>
        <h1 className='contact-title'>Discutons de votre <span style={{color : '#7c3aed'}}>projet</span></h1>
        <p className='contact-desc'>Une idee, un projet ou une opportunite ? N'hesitez pas a me contacter, je reponds rapidement</p>
      </div>
      <div className='contact_content'>
        <aside className='contact_infos'>
          <div className='contact_infos-card'>
            <h2>Informations de <span className='contact_infos-highlight'>contact</span></h2>
            <div className='contact_infos-list'>
              {infos.map((info)=>(
                  <div className='contact_infos-item'>
                    <div className='contact_infos-icon'>
                      {info.logo}
                    </div>
                    <div className='contact__infos-content'>
                      <h4 className="contact_infos-label">{info.title}</h4>
                      <p className="contact_infos-value">{info.context}</p>
                    </div>
                  </div>
              ))}
            </div>
          </div>
          <div className='contact_availabilit'>
            <div className='contact_availabilitit_header'>
              <FaPaperPlane className='contact_availabilit_icon' />
              <h4>Disponible pour de <span style={{color:'#7c3aed'}}>nouveaux projets</span> </h4>
            </div>
            <p>Je suis actuellement disponible pour des missions en freelance ou en CDI.</p>
            <ul style={{color:'#df4e0a'}}>
              Reponse sous 24h
            </ul>
          </div>
        </aside>
        <form className='contact_form'>
          <h2>Envoie moi un <span style={{color : '#7c3aed'}}>message</span></h2>
          <div className='contact_form-row'>
            <div className='contact_field'>
              <label className='contact_'>Nom</label>
              <input type='text' placeholder='Votre nom' />
            </div>
            <div className='contact_field'>
              <label>Email</label>
              <input type='email' placeholder='votre email'></input>
            </div>
          </div>
          <div className='contact_field'>
            <label>Sujet</label>
              <input type='text' placeholder='sujet de votre message ' className='contact_subject'/>
          </div>
          <div className='contact_field'>
            <label>Message</label>
            <textarea placeholder='Decrivez votre projet ou votre demande' className='contact_textarea'/>
          </div>
          <button className='contact_Bouton'>Envoyer le message <FaPaperPlane/></button>
          <p className='contact_privacy'>vos informations sont securisees et ne seront jamais partagees</p>
        </form>
      </div>
    </section>
  )
}

export default Contact