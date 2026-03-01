export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-400 py-8">
      <div className="container-custom text-center">
        <p>
          &copy; {currentYear} Meryem Touhafi Riffi. Tous droits réservés.
        </p>
        <p className="mt-2 text-sm">
          Portfolio conçu avec Next.js et Tailwind CSS
        </p>
      </div>
    </footer>
  )
}
