import Link from "next/link";

export default function JPRDPage() {
  const beneficios = [
    {
      icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
      title: "Prevención de Conflictos",
      desc: "Identificación y resolución temprana de controversias antes de que escalen",
    },
    {
      icon: "M13 10V3L4 14h7v7l9-11h-7z",
      title: "Continuidad de la Obra",
      desc: "Evita paralizaciones y garantiza el avance del proyecto",
    },
    {
      icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
      title: "Reducción de Arbitrajes",
      desc: "Menor judicialización de controversias contractuales",
    },
    {
      icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
      title: "Decisiones Técnicas",
      desc: "Resoluciones basadas en criterio técnico especializado",
    },
    {
      icon: "M13 10V3L4 14h7v7l9-11h-7z",
      title: "Rapidez",
      desc: "Pronunciamientos en plazos cortos (8-15 días)",
    },
    {
      icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
      title: "Ahorro de Costos",
      desc: "Reduce significativamente los costos de disputa",
    },
  ];

  const servicios = [
    {
      icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
      title: "Administración de JPRD",
      desc: "Gestión integral del mecanismo desde la conformación hasta el cierre",
    },
    {
      icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
      title: "Designación de Adjudicadores",
      desc: "Selección de expertos independientes por especialidad",
    },
    {
      icon: "M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z",
      title: "Gestión Administrativa",
      desc: "Soporte logístico y documental permanente",
    },
    {
      icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      title: "Secretaría Técnica",
      desc: "Apoyo especializado en la elaboración de pronunciamientos",
    },
    {
      icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
      title: "Organización de Audiencias",
      desc: "Coordinación de visitas de campo y sesiones de trabajo",
    },
    {
      icon: "M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z",
      title: "Administración Documental",
      desc: "Custodia y organización del expediente de la Junta",
    },
    {
      icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
      title: "Seguimiento del Procedimiento",
      desc: "Monitoreo continuo del cumplimiento de plazos y decisiones",
    },
  ];

  const procedimiento = [
    {
      num: 1,
      title: "Solicitud",
      desc: "Presentación del requerimiento por las partes",
    },
    {
      num: 2,
      title: "Evaluación",
      desc: "Análisis de viabilidad y documentación",
    },
    {
      num: 3,
      title: "Conformación de la Junta",
      desc: "Selección de miembros idóneos",
    },
    {
      num: 4,
      title: "Designación",
      desc: "Nombramiento oficial de adjudicadores",
    },
    {
      num: 5,
      title: "Instalación",
      desc: "Primera reunión y cronograma de trabajo",
    },
    { num: 6, title: "Seguimiento", desc: "Monitoreo constante de la obra" },
    { num: 7, title: "Decisión", desc: "Pronunciamientos vinculantes" },
  ];

  const applicants = [
    {
      icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
      title: "Entidades Públicas",
      desc: "Municipalidades, gobiernos regionales y ministerios",
    },
    {
      icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      title: "Contratistas",
      desc: "Empresas constructoras y ejecutoras de obra",
    },
    {
      icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
      title: "Consorcios",
      desc: "Uniones temporales de empresas",
    },
    {
      icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      title: "Empresas Privadas",
      desc: "Inversionistas y desarrolladores de proyectos",
    },
  ];

  const downloads = [
    {
      title: "Reglamento JPRD",
      size: "PDF - 380 KB",
      href: "/documentos/reglamento-jprd.pdf",
    },
    {
      title: "Tarifario JPRD",
      size: "PDF - 95 KB",
      href: "/documentos/tarifario-jprd.pdf",
    },
    {
      title: "Formatos",
      size: "PDF - 150 KB",
      href: "/documentos/formatos-jprd.pdf",
    },
    {
      title: "Código de Ética",
      size: "PDF - 210 KB",
      href: "/documentos/codigo-etica.pdf",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#1B3B6F] to-[#254a8a] text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1470&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <div className="inline-block bg-[#C9A961] text-[#1B3B6F] px-4 py-2 rounded-full text-sm font-bold mb-4">
            Servicio Principal
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
            Juntas de Prevención y Resolución de Disputas
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Mecanismo especializado que acompaña la ejecución de obras desde su
            inicio, previniendo y resolviendo controversias de manera oportuna
            para garantizar la{" "}
            <strong className="text-[#C9A961]">continuidad del proyecto</strong>
            .
          </p>
        </div>
      </section>

      {/* What is JPRD */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B3B6F] mb-6">
                ¿Qué es una JPRD?
              </h2>
            </div>
            <div className="bg-gradient-to-br from-[#C9A961]/10 to-[#1B3B6F]/5 p-8 lg:p-12 rounded-2xl border-2 border-[#C9A961]/30">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1">
                  <p className="text-lg leading-relaxed mb-6 text-gray-700">
                    Es un{" "}
                    <strong className="text-[#1B3B6F]">
                      mecanismo especializado
                    </strong>{" "}
                    que acompaña la ejecución de una obra desde su inicio,
                    permitiendo prevenir y resolver controversias de manera
                    oportuna,
                    <strong className="text-[#C9A961]">
                      {" "}
                      evitando la paralización del proyecto
                    </strong>
                    .
                  </p>
                  <div className="bg-[#1B3B6F] text-white p-6 rounded-xl">
                    <h3 className="font-bold text-[#C9A961] mb-3 flex items-center gap-2">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                      Característica Principal
                    </h3>
                    <p className="text-gray-200">
                      La Junta se instala al inicio de la obra y realiza visitas
                      periódicas de campo, conociendo el proyecto en tiempo real
                      y emitiendo pronunciamientos técnicos antes de que las
                      controversias escalen.
                    </p>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <svg
                    className="w-40 h-40 text-[#C9A961]/40"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 9h-2V7h-2v5H6v2h2v5h2v-5h2v-2z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#C9A961] font-medium text-sm uppercase tracking-wider mb-2 block">
              Ventajas Competitivas
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B3B6F] mb-4">
              Beneficios de la JPRD
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {beneficios.map((beneficio, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition duration-300 border-t-4 border-[#C9A961] group"
              >
                <div className="w-14 h-14 bg-[#1B3B6F] rounded-full flex items-center justify-center mb-6 group-hover:bg-[#C9A961] transition duration-300">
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
                      d={beneficio.icon}
                    />
                  </svg>
                </div>
                <h3 className="font-serif font-bold text-xl text-[#1B3B6F] mb-3">
                  {beneficio.title}
                </h3>
                <p className="text-gray-600">{beneficio.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#C9A961] font-medium text-sm uppercase tracking-wider mb-2 block">
              Lo que Ofrecemos
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B3B6F] mb-4">
              Nuestros Servicios JPRD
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
                <h3 className="font-serif text-gray-600 group-hover:text-white font-bold text-xl mb-3">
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

      {/* Procedure Section */}
      <section className="py-16 lg:py-20 bg-[#1B3B6F] text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Procedimiento
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Un proceso claro, estructurado y transparente para implementar su JPRD.
            </p>
          </div>

          <div className="max-w-4xl mx-auto relative">
            {/* Subtle connecting line for desktop */}
            <div className="hidden md:block absolute left-12 top-12 bottom-12 w-0.5 bg-gradient-to-b from-[#C9A961]/50 via-[#C9A961]/20 to-transparent"></div>

            {/* FASE 1: INICIO */}
            <div className="relative mb-10 md:mb-12 pl-0 md:pl-24">
              <div className="absolute left-0 top-0 w-24 h-24 hidden md:flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-[#254a8a] border-2 border-[#C9A961] flex items-center justify-center shadow-xl z-10">
                  <span className="text-[#C9A961] font-bold text-xl">1</span>
                </div>
              </div>
              
              <div className="bg-[#254a8a]/50 backdrop-blur-sm border border-[#C9A961]/30 rounded-xl p-6 md:p-8 hover:border-[#C9A961]/60 transition duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <span className="bg-[#C9A961] text-[#1B3B6F] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider md:hidden">
                    Fase 1
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-[#C9A961]">Inicio</h3>
                </div>
                
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#1B3B6F] border border-[#C9A961]/50 flex items-center justify-center text-sm font-bold text-[#C9A961]">
                      1
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg">Solicitud</h4>
                      <p className="text-gray-300 text-sm mt-1">Presentación formal del requerimiento por parte de las partes interesadas.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#1B3B6F] border border-[#C9A961]/50 flex items-center justify-center text-sm font-bold text-[#C9A961]">
                      2
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg">Evaluación</h4>
                      <p className="text-gray-300 text-sm mt-1">Análisis de viabilidad, alcance y revisión de la documentación del proyecto.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* FASE 2: CONFORMACIÓN */}
            <div className="relative mb-10 md:mb-12 pl-0 md:pl-24">
              <div className="absolute left-0 top-0 w-24 h-24 hidden md:flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-[#254a8a] border-2 border-[#C9A961] flex items-center justify-center shadow-xl z-10">
                  <span className="text-[#C9A961] font-bold text-xl">2</span>
                </div>
              </div>

              <div className="bg-[#254a8a]/50 backdrop-blur-sm border border-[#C9A961]/30 rounded-xl p-6 md:p-8 hover:border-[#C9A961]/60 transition duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <span className="bg-[#C9A961] text-[#1B3B6F] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider md:hidden">
                    Fase 2
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-[#C9A961]">Conformación</h3>
                </div>
                
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#1B3B6F] border border-[#C9A961]/50 flex items-center justify-center text-sm font-bold text-[#C9A961]">
                      3
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg">Conformación de la Junta</h4>
                      <p className="text-gray-300 text-sm mt-1">Selección de los miembros idóneos y expertos para el proyecto específico.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#1B3B6F] border border-[#C9A961]/50 flex items-center justify-center text-sm font-bold text-[#C9A961]">
                      4
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg">Designación</h4>
                      <p className="text-gray-300 text-sm mt-1">Aceptación formal y nombramiento oficial de los adjudicadores.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#1B3B6F] border border-[#C9A961]/50 flex items-center justify-center text-sm font-bold text-[#C9A961]">
                      5
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg">Instalación</h4>
                      <p className="text-gray-300 text-sm mt-1">Primera reunión oficial, firma de actas y establecimiento del cronograma.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* FASE 3: EJECUCIÓN */}
            <div className="relative pl-0 md:pl-24">
              <div className="absolute left-0 top-0 w-24 h-24 hidden md:flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-[#C9A961] border-2 border-[#1B3B6F] flex items-center justify-center shadow-xl z-10 ring-4 ring-[#C9A961]/20">
                  <span className="text-[#1B3B6F] font-bold text-xl">3</span>
                </div>
              </div>

              <div className="bg-[#254a8a]/50 backdrop-blur-sm border border-[#C9A961]/30 rounded-xl p-6 md:p-8 hover:border-[#C9A961] transition duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <span className="bg-[#C9A961] text-[#1B3B6F] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider md:hidden">
                    Fase 3
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-[#C9A961]">Ejecución</h3>
                </div>
                
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#1B3B6F] border border-[#C9A961]/50 flex items-center justify-center text-sm font-bold text-[#C9A961]">
                      6
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg">Seguimiento</h4>
                      <p className="text-gray-300 text-sm mt-1">Monitoreo constante de la obra, visitas de campo y atención preventiva.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#C9A961] border border-[#1B3B6F] flex items-center justify-center text-sm font-bold text-[#1B3B6F]">
                      7
                    </div>
                    <div>
                      <h4 className="font-bold text-[#C9A961] text-lg">Decisión</h4>
                      <p className="text-gray-300 text-sm mt-1">Emisión de pronunciamientos o decisiones vinculantes para resolver la disputa.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Who can request */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B3B6F] mb-4">
              ¿Quiénes pueden solicitarlo?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {applicants.map((item, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl transition duration-300 border border-gray-100"
              >
                <div className="w-16 h-16 bg-[#1B3B6F] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-[#C9A961]"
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
                <h3 className="font-bold text-[#1B3B6F] text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-[#1B3B6F] mb-4">
              Documentación JPRD
            </h2>
            <p className="text-gray-600">
              Descargue los documentos oficiales del servicio
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {downloads.map((doc, i) => (
              <Link
                key={i}
                href={doc.href}
                download
                className="bg-gray-50 p-6 rounded-xl shadow-md border-t-4 border-[#C9A961] hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col items-center text-center group"
              >
                <svg
                  className="w-12 h-12 text-red-600 mb-4 group-hover:scale-110 transition"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
                </svg>
                <h3 className="font-bold text-[#1B3B6F] mb-2">{doc.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{doc.size}</p>
                <span className="inline-flex items-center text-[#C9A961] font-semibold group-hover:text-[#1B3B6F] transition">
                  Descargar
                  <svg
                    className="w-4 h-4 ml-1 group-hover:translate-y-0.5 transition"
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
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-[#C9A961] to-[#b8984f] text-white text-center">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-serif font-bold mb-4">
            ¿Listo para implementar una JPRD en su proyecto?
          </h2>
          <p className="text-gray-100 mb-8 max-w-2xl mx-auto">
            Garantice la continuidad de su obra y evite costosas paralizaciones
            con nuestro mecanismo especializado
          </p>
          <Link
            href="/contacto"
            className="inline-block bg-[#1B3B6F] hover:bg-[#254a8a] text-white font-semibold py-3 px-8 rounded-lg transition duration-300 shadow-lg"
          >
            Solicitar Información
          </Link>
        </div>
      </section>
    </div>
  );
}
