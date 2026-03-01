export default function About() {
  return (
    <section id="à-propos" className="py-20 bg-gray-50">
      <div className="container-custom">
        <h2 className="section-title">À Propos de Moi</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              Je suis Meryem Touhafi Riffi, étudiante en première année à l'ESISA (École Supérieure d'Informatique et des Applications). Passionnée par les nouvelles technologies et l'innovation, je cherche constamment à approfondir mes connaissances en informatique.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Avec une volonté d'apprentissage continu et de développement personnel, j'aspire à devenir une professionnelle compétente et créative dans le domaine informatique.
            </p>

            <h3 className="text-2xl font-bold text-blue-600 mb-4">Formation</h3>
            <ul className="space-y-3">
              <li className="flex gap-3 text-gray-600">
                <span className="text-blue-600 font-bold">→</span>
                <div>
                  <p className="font-semibold">ESISA</p>
                  <p className="text-sm">1ère année Engineering (2024-2025)</p>
                </div>
              </li>
              <li className="flex gap-3 text-gray-600">
                <span className="text-blue-600 font-bold">→</span>
                <p>École Supérieure d'Informatique et des Applications</p>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-blue-100 to-blue-50 p-8 rounded-lg">
            <h3 className="text-xl font-bold text-blue-600 mb-4">Objectifs</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-2">
                <span className="text-blue-600">✓</span>
                Maîtriser les technologies modernes
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600">✓</span>
                Développer des solutions innovantes
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600">✓</span>
                Collaborer avec d'excellentes équipes
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600">✓</span>
                Contribuer à des projets significatifs
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
