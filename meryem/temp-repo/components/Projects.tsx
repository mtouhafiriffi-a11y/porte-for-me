const projectsData = [
  {
    title: 'Application de Gestion',
    tech: 'Python',
    description:
      'Application console de gestion en Python. Apprentissage des concepts fondamentaux de programmation.',
    period: '1ère année - ESISA',
  },
  {
    title: 'Site Web Responsif',
    tech: 'HTML/CSS',
    description:
      'Site web statique avec design responsive. Démonstration des compétences en front-end.',
    period: '1ère année - ESISA',
  },
  {
    title: 'Base de Données',
    tech: 'MySQL',
    description:
      'Conception et implémentation d\'une base de données MySQL. Apprentissage du modèle relationnel.',
    period: '1ère année - ESISA',
  },
]

export default function Projects() {
  return (
    <section id="projets" className="py-20 bg-gray-50">
      <div className="container-custom">
        <h2 className="section-title">Mes Projets</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projectsData.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-blue-800 flex-1">
                    {project.title}
                  </h3>
                  <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {project.tech}
                  </span>
                </div>
                <p className="text-gray-600 mb-4 flex-1">{project.description}</p>
              </div>
              <div className="px-6 py-4 bg-gray-50 border-t text-sm text-gray-500">
                {project.period}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
