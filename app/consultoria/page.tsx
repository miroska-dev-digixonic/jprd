import Link from "next/link";

export default function ConsultoriaPage() {
  const areas = [
    {
      icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
      title: "Contrataciones del Estado",
      desc: "Asesoría especializada en todo el ciclo de la contratación pública",
      items: [
        "Procedimientos de selección",
        "Ejecución contractual",
        "Penalidades",
        "Prestaciones adicionales",
        "Liquidaciones",
        "Resolución contractual",
      ],
    },
    {
      icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
      title: "JPRD",
      desc: "Implementación y acompañamiento de Juntas de Prevención y Resolución de Disputas",
      items: [
        "Implementación",
        "Capacitación",
        "Reglamentos",
        "Asistencia técnica",
      ],
    },
    {
      icon: "M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3",
      title: "Arbitraje",
      desc: "Estrategia y defensa en procedimientos arbitrales",
      items: [
        "Estrategia",
        "Defensa",
        "Elaboración de escritos",
        "Gestión de pruebas",
      ],
    },
    {
      icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      title: "Gestión Pública",
      desc: "Fortalecimiento de capacidades institucionales",
      items: [
        "Instrumentos de gestión",
        "Procedimientos administrativos",
        "Asistencia técnica",
      ],
    },
    {
      icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
      title: "Capacitación",
      desc: "Programas de formación especializada",
      items: [
        "Cursos",
        "Talleres",
        "Seminarios",
        "Programas para entidades públicas",
      ],
    },
  ];

  const clients = [
    {
      icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
      title: "Municipalidades",
      desc: "Gobiernos locales",
    },
    {
      icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5",
      title: "Gobiernos Regionales",
      desc: "Administración regional",
    },
    {
      icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5",
      title: "Ministerios",
      desc: "Entidades del gobierno central",
    },
    {
      icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      title: "Empresas Constructoras",
      desc: "Ejecutoras de obra",
    },
    {
      icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7",
      title: "Consultoras",
      desc: "Firmas de consultoría",
    },
    {
      icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      title: "Contratistas",
      desc: "Proveedores del Estado",
    },
  ];

  const diferenciales = [
    {
      icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
      title: "Respaldo Patrimonial",
      desc: "Garantía de seriedad y compromiso",
    },
    {
      icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      title: "Experiencia Comprobada",
      desc: "Más de 10 años en el sector",
    },
    {
      icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
      title: "Equipo Multidisciplinario",
      desc: "Abogados, ingenieros y economistas",
    },
    {
      icon: "M13 10V3L4 14h7v7l9-11h-7z",
      title: "Soluciones Prácticas",
      desc: "Enfoque en resultados tangibles",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#1B3B6F] to-[#254a8a] text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1470&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <div className="inline-block bg-[#C9A961] text-[#1B3B6F] px-4 py-2 rounded-full text-sm font-bold mb-4">
            Asesoría Especializada
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
            Consultoría Especializada
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            No brindamos asesoría genérica. Somos expertos en áreas críticas que
            requieren
            <strong className="text-[#C9A961]">
              {" "}
              respaldo técnico y patrimonial
            </strong>{" "}
            para maximizar el retorno y la seguridad de su inversión.
          </p>
        </div>
      </section>

      {/* Approach */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B3B6F] mb-6">
              Enfoque Especializado
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              A diferencia de consultoras generalistas, nos hemos especializado
              en áreas técnicas específicas del sector construcción y
              contratación pública, brindando un valor agregado basado en
              experiencia práctica y conocimiento profundo del marco normativo.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
              <div className="bg-gradient-to-br from-[#1B3B6F] to-[#254a8a] text-white p-8 rounded-xl">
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
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="font-bold text-xl mb-3">Conocimiento Técnico</h3>
                <p className="text-gray-300">
                  Dominio profundo de la normativa de contrataciones del Estado
                  y gestión de proyectos
                </p>
              </div>
              <div className="bg-gradient-to-br from-[#C9A961] to-[#b8984f] text-[#1B3B6F] p-8 rounded-xl">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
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
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="font-bold text-xl mb-3">Respaldo Patrimonial</h3>
                <p className="text-gray-700">
                  Garantía de seriedad y compromiso con resultados medibles
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#C9A961] font-medium text-sm uppercase tracking-wider mb-2 block">
              Áreas de Práctica
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B3B6F] mb-4">
              Especialidades de Consultoría
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {areas.map((area, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition duration-300 border-l-4 border-[#C9A961]"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 bg-[#1B3B6F] rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-7 h-7 text-[#C9A961]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d={area.icon}
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-xl text-[#1B3B6F] mb-2">
                      {area.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{area.desc}</p>
                  </div>
                </div>
                <ul className="space-y-2 pl-18">
                  {area.items.map((item, j) => (
                    <li
                      key={j}
                      className="flex items-start text-sm text-gray-600 ml-18"
                    >
                      <svg
                        className="w-4 h-4 text-[#C9A961] mr-2 mt-0.5 flex-shrink-0"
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
                      {item}
                    </li>
                  ))}
                </ul>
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
              Nuestros Diferenciales
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Lo que nos distingue de otras firmas de consultoría
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {diferenciales.map((item, i) => (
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

      {/* Clients */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B3B6F] mb-4">
              ¿A quién asesoramos?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Brindamos respaldo técnico y patrimonial a los principales actores
              del desarrollo nacional
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
            {clients.map((client, i) => (
              <div
                key={i}
                className="bg-gray-50 p-6 rounded-xl text-center hover:bg-[#1B3B6F] hover:text-white transition duration-300 group"
              >
                <div className="w-14 h-14 bg-[#1B3B6F] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#C9A961] transition duration-300">
                  <svg
                    className="w-7 h-7 text-[#C9A961] group-hover:text-white transition"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={client.icon}
                    />
                  </svg>
                </div>
                <h3 className="font-bold text-[#1B3B6F] group-hover:text-white mb-1 text-sm">
                  {client.title}
                </h3>
                <p className="text-gray-500 group-hover:text-gray-300 text-xs">
                  {client.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-[#C9A961] to-[#b8984f] text-white text-center">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-serif font-bold mb-4">
            ¿Necesita asesoría especializada?
          </h2>
          <p className="text-gray-100 mb-8 max-w-2xl mx-auto">
            Nuestro equipo de expertos está listo para brindarle soluciones
            prácticas y efectivas adaptadas a sus necesidades específicas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contacto"
              className="inline-block bg-[#1B3B6F] hover:bg-[#254a8a] text-white font-semibold py-3 px-8 rounded-lg transition duration-300 shadow-lg"
            >
              Solicitar Consultoría
            </Link>
            <Link
              href="/servicios"
              className="inline-block bg-white hover:bg-gray-100 text-[#1B3B6F] font-semibold py-3 px-8 rounded-lg transition duration-300"
            >
              Ver Todos los Servicios
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
