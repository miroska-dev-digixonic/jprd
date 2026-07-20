import Link from "next/link";

export default function ArbitrajePage() {
  const administramos = [
    {
      title: "Contratación Pública",
      desc: "Arbitrajes derivados de contratos con el Estado",
    },
    {
      title: "Arbitrajes Privados",
      desc: "Controversias entre particulares y empresas",
    },
    {
      title: "Ejecución Contractual",
      desc: "Incumplimientos y interpretación de contratos",
    },
    {
      title: "Ampliaciones de Plazo",
      desc: "Disputas por extensiones temporales del proyecto",
    },
    {
      title: "Penalidades",
      desc: "Controversias sobre multas y sanciones contractuales",
    },
    {
      title: "Liquidaciones",
      desc: "Disputas en el cierre financiero de contratos",
    },
    {
      title: "Resolución de Contratos",
      desc: "Terminación anticipada de relaciones contractuales",
    },
    {
      title: "Mayores Gastos Generales",
      desc: "Reclamaciones por costos adicionales",
    },
    {
      title: "Valorizaciones",
      desc: "Controversias sobre valoración de obras y servicios",
    },
  ];

  const servicios = [
    {
      icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
      title: "Administración Integral",
      desc: "Gestión completa del procedimiento arbitral desde el inicio hasta el laudo",
    },
    {
      icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
      title: "Designación de Árbitros",
      desc: "Selección de árbitros especializados e independientes por materia",
    },
    {
      icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      title: "Secretaría Arbitral",
      desc: "Soporte administrativo y técnico durante todo el proceso",
    },
    {
      icon: "M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z",
      title: "Gestión Documental",
      desc: "Custodia y organización del expediente arbitral",
    },
    {
      icon: "M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z",
      title: "Audiencias Virtuales",
      desc: "Plataforma tecnológica para audiencias remotas",
    },
    {
      icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      title: "Notificaciones",
      desc: "Comunicaciones oficiales electrónicas y físicas",
    },
  ];

  const whyChooseUs = [
    {
      icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
      title: "Transparencia",
      desc: "Procesos claros y auditables",
    },
    {
      icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
      title: "Independencia",
      desc: "Imparcialidad absoluta",
    },
    {
      icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      title: "Especialistas",
      desc: "Árbitros de alto nivel",
    },
    {
      icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
      title: "Plazos Eficientes",
      desc: "Agilidad procesal",
    },
    {
      icon: "M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M12 8a4 4 0 100 8 4 4 0 000-8zm0 10a10 10 0 100-20 10 10 0 000 20z",
      title: "Atención Personalizada",
      desc: "Acompañamiento cercano",
    },
  ];

  const downloads = [
    {
      title: "Reglamento de Arbitraje",
      size: "PDF - 450 KB",
      href: "/documentos/reglamento-arbitraje.pdf",
    },
    {
      title: "Tarifario Arbitraje",
      size: "PDF - 120 KB",
      href: "/documentos/tarifario-arbitraje.pdf",
    },
    {
      title: "Solicitud de Arbitraje",
      size: "PDF - 85 KB",
      href: "/documentos/solicitud-arbitraje.pdf",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#1B3B6F] to-[#254a8a] text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1470&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <div className="inline-block bg-[#C9A961] text-[#1B3B6F] px-4 py-2 rounded-full text-sm font-bold mb-4">
            Mecanismo Alternativo de Solución de Controversias
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
            Arbitraje
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Resolución confidencial, eficiente y vinculante de controversias
            comerciales y contractuales mediante árbitros independientes de
            reconocido prestigio.
          </p>
        </div>
      </section>

      {/* What is Arbitration */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B3B6F] mb-6">
                ¿Qué es el Arbitraje?
              </h2>
            </div>
            <div className="bg-gradient-to-br from-[#1B3B6F] to-[#254a8a] text-white p-8 lg:p-12 rounded-2xl shadow-xl">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1">
                  <p className="text-lg leading-relaxed mb-6">
                    El arbitraje es un{" "}
                    <strong className="text-[#C9A961]">
                      mecanismo alternativo de solución de controversias
                    </strong>{" "}
                    mediante el cual las partes someten sus conflictos a uno o
                    más árbitros independientes, quienes emiten un
                    <strong className="text-[#C9A961]">
                      {" "}
                      laudo con efectos vinculantes
                    </strong>{" "}
                    y ejecutables.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <svg
                        className="w-6 h-6 text-[#C9A961] mr-3 mt-0.5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span>Confidencialidad total del proceso</span>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="w-6 h-6 text-[#C9A961] mr-3 mt-0.5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span>Decisiones técnicas especializadas</span>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="w-6 h-6 text-[#C9A961] mr-3 mt-0.5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span>Menores costos y tiempos vs. proceso judicial</span>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="w-6 h-6 text-[#C9A961] mr-3 mt-0.5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span>Laudos ejecutables internacionalmente</span>
                    </li>
                  </ul>
                </div>
                <div className="flex-shrink-0">
                  <svg
                    className="w-32 h-32 text-[#C9A961]/30"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Administer */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#C9A961] font-medium text-sm uppercase tracking-wider mb-2 block">
              Ámbito de Aplicación
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B3B6F] mb-4">
              ¿Qué Administramos?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {administramos.map((item, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300 border-l-4 border-[#C9A961]"
              >
                <h3 className="font-serif font-bold text-[#1B3B6F] text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#C9A961] font-medium text-sm uppercase tracking-wider mb-2 block">
              Nuestros Servicios
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B3B6F] mb-4">
              Administración Arbitral Integral
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {servicios.map((servicio, i) => (
              <div
                key={i}
                className="bg-gray-50 p-8 rounded-xl hover:bg-[#1B3B6F] hover:text-white transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-[#C9A961] rounded-lg flex items-center justify-center mb-6 group-hover:bg-white transition duration-300">
                  <svg
                    className="w-7 h-7 text-white group-hover:text-[#1B3B6F] transition"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={servicio.icon}
                    />
                  </svg>
                </div>
                <h3 className="font-serif text-gray-500 font-bold text-xl mb-3">
                  {servicio.title}
                </h3>
                <p className="text-gray-600 group-hover:text-gray-300">
                  {servicio.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-20 bg-[#1B3B6F] text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              ¿Por qué elegirnos?
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Garantizamos un servicio de excelencia con los más altos
              estándares de calidad
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {whyChooseUs.map((item, i) => (
              <div
                key={i}
                className="bg-[#254a8a] p-6 rounded-xl text-center hover:bg-[#2f59a5] transition duration-300 border border-[#C9A961]/20"
              >
                <div className="w-16 h-16 bg-[#C9A961] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-[#1B3B6F]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={item.icon}
                    />
                  </svg>
                </div>
                <h3 className="font-bold text-[#C9A961] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-[#1B3B6F] mb-4">
              Documentación
            </h2>
            <p className="text-gray-600">
              Descargue los documentos oficiales del arbitraje
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {downloads.map((doc, i) => (
              <Link
                key={i}
                href={doc.href}
                download
                className="bg-white p-6 rounded-xl shadow-md border-t-4 border-[#C9A961] hover:shadow-xl transition duration-300 flex items-center justify-between group"
              >
                <div className="flex items-center gap-4">
                  <svg
                    className="w-12 h-12 text-red-600 group-hover:scale-110 transition"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
                  </svg>
                  <div>
                    <h3 className="font-bold text-[#1B3B6F]">{doc.title}</h3>
                    <p className="text-sm text-gray-500">{doc.size}</p>
                  </div>
                </div>
                <svg
                  className="w-6 h-6 text-[#C9A961] group-hover:translate-y-0.5 transition"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-[#1B3B6F] to-[#254a8a] text-white text-center">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-serif font-bold mb-4">
            ¿Necesita iniciar un arbitraje?
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Nuestro equipo está listo para brindarle la asesoría y
            administración que su caso requiere
          </p>
          <Link
            href="/contacto"
            className="inline-block bg-[#C9A961] hover:bg-[#b8984f] text-white font-semibold py-3 px-8 rounded-lg transition duration-300 shadow-lg"
          >
            Contáctenos Ahora
          </Link>
        </div>
      </section>
    </div>
  );
}
