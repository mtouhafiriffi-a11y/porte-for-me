'use client'

import { FaLinkedin, FaEnvelope } from 'react-icons/fa'

export default function Contact() {
  return (
    <section id="contact" className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
      <div className="container-custom text-center">
        <h2 className="text-4xl font-bold mb-6">Me Contacter</h2>
        <p className="text-xl mb-12 opacity-90">
          N'hésitez pas à me contacter pour des opportunités, des collaborations ou simplement pour discuter!
        </p>

        <div className="flex gap-6 justify-center flex-wrap">
          <a
            href={process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/in/meryem-touhafi-riffi'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white/20 hover:bg-white hover:text-blue-600 px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:-translate-y-1"
          >
            <FaLinkedin size={24} />
            LinkedIn
          </a>
          <a
            href={`mailto:${process.env.NEXT_PUBLIC_EMAIL || 'meryem.touhafi@example.com'}`}
            className="inline-flex items-center gap-3 bg-white/20 hover:bg-white hover:text-blue-600 px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:-translate-y-1"
          >
            <FaEnvelope size={24} />
            Email
          </a>
        </div>
      </div>
    </section>
  )
}
