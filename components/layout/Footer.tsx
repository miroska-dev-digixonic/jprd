import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1B3B6F] text-white pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Col 1: About */}
          <div>
            <Link href="/" className="flex items-center mb-8">
              <img
                src="/assets/images/logo.svg"
                alt="Centro de Arbitraje"
                className="h-24 w-auto"
              />
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed">
              Soluciones arbitrales y de inversión que generan valor con
              seguridad, respaldo y confianza.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="/" className="hover:text-[#C9A961] transition">
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="/quienes-somos"
                  className="hover:text-[#C9A961] transition"
                >
                  Quiénes somos
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios"
                  className="hover:text-[#C9A961] transition"
                >
                  Servicios
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Servicios</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link
                  href="/arbitraje"
                  className="hover:text-[#C9A961] transition"
                >
                  Arbitraje
                </Link>
              </li>
              <li>
                <Link href="/jprd" className="hover:text-[#C9A961] transition">
                  JPRD
                </Link>
              </li>
              <li>
                <Link
                  href="/consultoria"
                  className="hover:text-[#C9A961] transition"
                >
                  Consultoría
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start">
                <svg
                  className="w-5 h-5 mr-2 mt-0.5 text-[#C9A961] flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>Conjunto habitacional pachacutec F-304, Cusco</span>
              </li>
              <li className="flex items-center">
                <svg
                  className="w-5 h-5 mr-2 text-[#C9A961] flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <a
                  href="mailto:info@centroarbitraje.com"
                  className="hover:text-[#C9A961] transition"
                >
                  info@centroarbitraje.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>
            &copy; {currentYear} Centro de Arbitraje. Todos los derechos
            reservados.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link
              href="/politica-de-privacidad"
              className="hover:text-[#C9A961] transition"
            >
              Política de Privacidad
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
