'use client'

import { FaCode, FaDatabase, FaTools, FaBrain, FaGlobe, FaPuzzlePiece } from 'react-icons/fa'

const skillsData = [
  {
    icon: FaCode,
    title: 'Programmation',
    description: 'Python, JavaScript, HTML/CSS',
  },
  {
    icon: FaDatabase,
    title: 'Bases de Données',
    description: 'SQL, MySQL, Notions essentielles',
  },
  {
    icon: FaTools,
    title: 'Outils & Logiciels',
    description: 'Git, VS Code, Office Suite',
  },
  {
    icon: FaBrain,
    title: 'Soft Skills',
    description: 'Travail d\'équipe, Communication, Créativité',
  },
  {
    icon: FaGlobe,
    title: 'Langues',
    description: 'Arabe, Français, Anglais',
  },
  {
    icon: FaPuzzlePiece,
    title: 'Résolution de Problèmes',
    description: 'Algorithmes, Logique, Analytique',
  },
]

export default function Skills() {
  return (
    <section id="compétences" className="py-20 bg-white">
      <div className="container-custom">
        <h2 className="section-title">Mes Compétences</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {skillsData.map((skill, index) => {
            const Icon = skill.icon
            return (
              <div
                key={index}
                className="group bg-gray-50 p-8 rounded-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 hover:border-blue-600 border-2 border-transparent"
              >
                <div className="text-4xl text-blue-600 mb-4 group-hover:scale-110 transition-transform">
                  <Icon />
                </div>
                <h3 className="text-xl font-bold text-blue-800 mb-2">
                  {skill.title}
                </h3>
                <p className="text-gray-600">{skill.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
