import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-[#1B3B6F] text-white py-24 lg:py-32 overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 opacity-10 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1470&auto=format&fit=crop')" }}
        ></div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center max-w-4xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 leading-tight">
            Soluciones Arbitrales que Generan Valor
          </h1>
          <p className="text-xl text-gray-300 mb-10 leading-relaxed">
            Seguridad, Respaldo Patrimonial y Confianza en cada decisión.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="#servicios" 
              className="bg-[#C9A961] hover:bg-[#b8984f] text-white font-semibold py-3 px-8 rounded transition duration-300 text-center"
            >
              Nuestros Servicios
            </Link>
            <Link 
              href="/contacto" 
              className="border-2 border-white text-white hover:bg-white hover:text-[#1B3B6F] font-semibold py-3 px-8 rounded transition duration-300 text-center"
            >
              Contáctanos
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#C9A961] font-medium text-sm uppercase tracking-wider mb-2 block">
              Qué Ofrecemos
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B3B6F] mb-4">
              Nuestros Servicios
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: Arbitraje */}
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition duration-300 group flex flex-col">
              <div className="w-14 h-14 bg-[#1B3B6F] rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#C9A961] transition duration-300">
                <svg className="w-8 h-8 text-[#C9A961] group-hover:text-white transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-bold text-[#1B3B6F] mb-3">Arbitraje</h3>
              <p className="text-gray-600 mb-6 flex-grow">
                Mecanismo alternativo de solución de controversias mediante árbitros independientes, 
                emitiendo laudos vinculantes en contratación pública, privada y ejecución contractual.
              </p>
              <Link 
                href="/arbitraje" 
                className="text-[#C9A961] font-semibold hover:text-[#1B3B6F] transition inline-flex items-center mt-auto"
              >
                Ver más
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Card 2: JPRD */}
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition duration-300 group flex flex-col border-2 border-[#C9A961]/20">
              <div className="absolute top-4 right-4 bg-[#C9A961] text-white text-xs font-bold px-3 py-1 rounded-full">
                Servicio Principal
              </div>
              <div className="w-14 h-14 bg-[#1B3B6F] rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#C9A961] transition duration-300">
                <svg className="w-8 h-8 text-[#C9A961] group-hover:text-white transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-bold text-[#1B3B6F] mb-3">JPRD</h3>
              <p className="text-gray-600 mb-6 flex-grow">
                Juntas de Prevención y Resolución de Disputas que acompañan la ejecución de obras 
                desde su inicio, previniendo controversias y evitando la paralización del proyecto.
              </p>
              <Link 
                href="/jprd" 
                className="text-[#C9A961] font-semibold hover:text-[#1B3B6F] transition inline-flex items-center mt-auto"
              >
                Ver más
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Card 3: Consultoría */}
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition duration-300 group flex flex-col">
              <div className="w-14 h-14 bg-[#1B3B6F] rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#C9A961] transition duration-300">
                <svg className="w-8 h-8 text-[#C9A961] group-hover:text-white transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-bold text-[#1B3B6F] mb-3">Consultoría</h3>
              <p className="text-gray-600 mb-6 flex-grow">
                Asesoría experta en contrataciones del Estado, implementación de JPRD, estrategia 
                arbitral y gestión pública para entidades y empresas constructoras.
              </p>
              <Link 
                href="/consultoria" 
                className="text-[#C9A961] font-semibold hover:text-[#1B3B6F] transition inline-flex items-center mt-auto"
              >
                Ver más
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B3B6F]">
              Nuestros Pilares
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {/* Pillar 1 */}
            <div className="p-6">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-[#C9A961]">
                <svg className="w-10 h-10 text-[#1B3B6F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-bold text-[#1B3B6F] mb-2">Seguridad</h3>
              <p className="text-gray-600">En cada decisión</p>
            </div>

            {/* Pillar 2 */}
            <div className="p-6">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-[#C9A961]">
                <svg className="w-10 h-10 text-[#1B3B6F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-bold text-[#1B3B6F] mb-2">Respaldo</h3>
              <p className="text-gray-600">Patrimonial garantizado</p>
            </div>

            {/* Pillar 3 */}
            <div className="p-6">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-[#C9A961]">
                <svg className="w-10 h-10 text-[#1B3B6F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="text-xl font-serif font-bold text-[#1B3B6F] mb-2">Confianza</h3>
              <p className="text-gray-600">En su inversión</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}