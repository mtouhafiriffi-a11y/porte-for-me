'use client'

import Link from 'next/link'
import { FaLinkedin } from 'react-icons/fa'

export default function Hero() {
  return (
    <section id="accueil" className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-32 md:py-48">
      <div className="container-custom text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Meryem Touhafi Riffi
        </h1>
        <p className="text-2xl md:text-3xl mb-4 opacity-95">
          Étudiante en 1ère année à l'ESISA
        </p>
        <p className="text-xl mb-8 opacity-90">
          Passionnée par l'informatique et l'innovation technologique
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="#projets"
            className="btn-primary"
          >
            Voir mes projets
          </a>
          <a
            href={process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/in/meryem-touhafi-riffi'}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex items-center gap-2"
          >
            <FaLinkedin size={20} />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
