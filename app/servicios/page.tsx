import Link from "next/link";

export default function ServiciosPage() {
  // --- DATA FROM PDF ---

  const jprdBenefits = [
    "Prevención de conflictos",
    "Continuidad de la obra",
    "Reducción de arbitrajes",
    "Decisiones técnicas",
    "Rapidez",
    "Ahorro de costos",
  ];

  const jprdServices = [
    "Administración de JPRD",
    "Designación de adjudicadores",
    "Gestión administrativa",
    "Secretaría técnica",
    "Organización de audiencias",
    "Administración documental",
    "Seguimiento del procedimiento",
  ];

  const jprdProcedure = [
    "Solicitud",
    "Evaluación",
    "Conformación de la Junta",
    "Designación",
    "Instalación",
    "Seguimiento",
    "Decisión",
  ];

  const jprdApplicants = [
    "Entidades públicas",
    "Contratistas",
    "Consorcios",
    "Empresas privadas",
  ];

  const arbitrajeAdministramos = [
    "Arbitrajes en contratación pública",
    "Arbitrajes privados",
    "Controversias contractuales",
    "Ejecución contractual",
    "Ampliaciones de plazo",
    "Penalidades",
    "Liquidaciones",
    "Resolución de contratos",
    "Mayores gastos generales",
    "Valorizaciones",
  ];

  const arbitrajeServicios = [
    "Administración integral del arbitraje",
    "Designación de árbitros",
    "Secretaría arbitral",
    "Gestión documental",
    "Audiencias virtuales",
    "Notificaciones",
    "Custodia del expediente",
  ];

  const arbitrajePorQue = [
    "Transparencia",
    "Independencia",
    "Especialistas",
    "Plazos eficientes",
    "Atención personalizada",
  ];

  const consultoriaAreas = [
    {
      title: "Contrataciones del Estado",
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
      title: "JPRD",
      items: [
        "Implementación",
        "Capacitación",
        "Reglamentos",
        "Asistencia técnica",
      ],
    },
    {
      title: "Arbitraje",
      items: [
        "Estrategia",
        "Defensa",
        "Elaboración de escritos",
        "Gestión de pruebas",
      ],
    },
    {
      title: "Gestión Pública",
      items: [
        "Instrumentos de gestión",
        "Procedimientos administrativos",
        "Asistencia técnica",
      ],
    },
    {
      title: "Capacitación",
      items: [
        "Cursos",
        "Talleres",
        "Seminarios",
        "Programas para entidades públicas",
      ],
    },
  ];

  const consultoriaClientes = [
    "Municipalidades",
    "Gobiernos Regionales",
    "Ministerios",
    "Empresas constructoras",
    "Consultoras",
    "Contratistas",
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-linear-to-r from-[#1B3B6F] to-[#254a8a] text-white py-16 lg:py-24 overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
            Nuestros Servicios
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Soluciones integrales en Arbitraje, JPRD y Consultoría Especializada
            con los más altos estándares de calidad, transparencia y eficiencia
            técnica.
          </p>
        </div>
      </section>

      {/* ==========================================
          SERVICE 1: JPRD (Principal Servicio)
      ========================================== */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block bg-[#C9A961] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
                Servicio Principal
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B3B6F] mb-4">
                Juntas de Prevención y Resolución de Disputas (JPRD)
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
                Es un mecanismo especializado que acompaña la ejecución de una
                obra desde su inicio, permitiendo prevenir y resolver
                controversias de manera oportuna,{" "}
                <strong>evitando la paralización del proyecto</strong>.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start relative">
              <div className="space-y-8 relative lg:sticky lg:top-22">
                <div className="bg-gray-50 p-8 rounded-xl border-l-4 border-[#C9A961]">
                  <h3 className="text-xl font-serif font-bold text-[#1B3B6F] mb-4">
                    Beneficios Clave
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {jprdBenefits.map((item, i) => (
                      <li key={i} className="flex items-center text-gray-700">
                        <svg
                          className="w-5 h-5 text-[#C9A961] mr-2 shrink-0"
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

                <div>
                  <h3 className="text-xl font-serif font-bold text-[#1B3B6F] mb-4">
                    Nuestros Servicios JPRD
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {jprdServices.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start text-gray-600 text-sm"
                      >
                        <span className="w-1.5 h-1.5 bg-[#1B3B6F] rounded-full mt-2 mr-2 shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/jprd"
                  className="inline-flex items-center text-[#C9A961] font-semibold hover:text-[#1B3B6F] transition group"
                >
                  Conocer más sobre JPRD
                  <svg
                    className="w-5 h-5 ml-2 group-hover:translate-x-1 transition"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>
              </div>

              <div className="bg-[#1B3B6F] text-white p-6 md:p-10 rounded-xl shadow-lg max-w-3xl mx-auto">
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-[#C9A961] mb-8 text-center">
                  Procedimiento
                </h3>

                {/* Vertical Timeline Container */}
                <div className="relative pl-12 md:pl-16">
                  {/* The Elegant Connecting Line */}
                  <div className="absolute left-5 md:left-7 top-4 bottom-4 w-0.5 bg-linear-to-b from-[#C9A961] via-[#C9A961]/40 to-transparent"></div>

                  {/* ==========================================
        FASE 1: INICIO
    ========================================== */}
                  <div className="mb-8">
                    <h4 className="text-[#C9A961] font-serif font-bold text-lg mb-6 relative z-10 bg-[#1B3B6F] inline-block pr-4">
                      Fase 1: Inicio
                    </h4>
                    <div className="space-y-8">
                      {/* Step 1 */}
                      <div className="relative flex items-start gap-6">
                        <div className="absolute -left-12 md:-left-16 w-10 h-10 rounded-full bg-[#254a8a] border-2 border-[#C9A961] text-[#C9A961] font-bold flex items-center justify-center shrink-0 z-10 shadow-lg">
                          1
                        </div>
                        <div className="pt-1.5">
                          <p className="font-bold text-white text-lg">
                            Solicitud
                          </p>
                          <p className="text-gray-300 text-sm mt-1">
                            Presentación formal del requerimiento por parte del
                            interesado.
                          </p>
                        </div>
                      </div>
                      {/* Step 2 */}
                      <div className="relative flex items-start gap-6">
                        <div className="absolute -left-12 md:-left-16 w-10 h-10 rounded-full bg-[#254a8a] border-2 border-[#C9A961] text-[#C9A961] font-bold flex items-center justify-center shrink-0 z-10 shadow-lg">
                          2
                        </div>
                        <div className="pt-1.5">
                          <p className="font-bold text-white text-lg">
                            Evaluación
                          </p>
                          <p className="text-gray-300 text-sm mt-1">
                            Análisis de viabilidad y revisión de la
                            documentación presentada.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ==========================================
        FASE 2: CONFORMACIÓN
    ========================================== */}
                  <div className="mb-8">
                    <h4 className="text-[#C9A961] font-serif font-bold text-lg mb-6 relative z-10 bg-[#1B3B6F] inline-block pr-4">
                      Fase 2: Conformación
                    </h4>
                    <div className="space-y-8">
                      {/* Step 3 */}
                      <div className="relative flex items-start gap-6">
                        <div className="absolute -left-12 md:-left-16 w-10 h-10 rounded-full bg-[#254a8a] border-2 border-[#C9A961] text-[#C9A961] font-bold flex items-center justify-center flex-shrink-0 z-10 shadow-lg">
                          3
                        </div>
                        <div className="pt-1.5">
                          <p className="font-bold text-white text-lg">
                            Conformación de la Junta
                          </p>
                          <p className="text-gray-300 text-sm mt-1">
                            Selección de los miembros idóneos para el proyecto
                            específico.
                          </p>
                        </div>
                      </div>
                      {/* Step 4 */}
                      <div className="relative flex items-start gap-6">
                        <div className="absolute -left-12 md:-left-16 w-10 h-10 rounded-full bg-[#254a8a] border-2 border-[#C9A961] text-[#C9A961] font-bold flex items-center justify-center flex-shrink-0 z-10 shadow-lg">
                          4
                        </div>
                        <div className="pt-1.5">
                          <p className="font-bold text-white text-lg">
                            Designación
                          </p>
                          <p className="text-gray-300 text-sm mt-1">
                            Aceptación formal y nombramiento oficial de los
                            adjudicadores.
                          </p>
                        </div>
                      </div>
                      {/* Step 5 */}
                      <div className="relative flex items-start gap-6">
                        <div className="absolute -left-12 md:-left-16 w-10 h-10 rounded-full bg-[#254a8a] border-2 border-[#C9A961] text-[#C9A961] font-bold flex items-center justify-center flex-shrink-0 z-10 shadow-lg">
                          5
                        </div>
                        <div className="pt-1.5">
                          <p className="font-bold text-white text-lg">
                            Instalación
                          </p>
                          <p className="text-gray-300 text-sm mt-1">
                            Primera reunión oficial y establecimiento del
                            cronograma de trabajo.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ==========================================
        FASE 3: EJECUCIÓN
    ========================================== */}
                  <div className="mb-4">
                    <h4 className="text-[#C9A961] font-serif font-bold text-lg mb-6 relative z-10 bg-[#1B3B6F] inline-block pr-4">
                      Fase 3: Ejecución
                    </h4>
                    <div className="space-y-8">
                      {/* Step 6 */}
                      <div className="relative flex items-start gap-6">
                        <div className="absolute -left-12 md:-left-16 w-10 h-10 rounded-full bg-[#254a8a] border-2 border-[#C9A961] text-[#C9A961] font-bold flex items-center justify-center flex-shrink-0 z-10 shadow-lg">
                          6
                        </div>
                        <div className="pt-1.5">
                          <p className="font-bold text-white text-lg">
                            Seguimiento
                          </p>
                          <p className="text-gray-300 text-sm mt-1">
                            Monitoreo constante de la obra y atención preventiva
                            de controversias.
                          </p>
                        </div>
                      </div>
                      {/* Step 7 */}
                      <div className="relative flex items-start gap-6">
                        <div className="absolute -left-12 md:-left-16 w-10 h-10 rounded-full bg-[#C9A961] border-2 border-[#1B3B6F] text-[#1B3B6F] font-bold flex items-center justify-center flex-shrink-0 z-10 shadow-lg ring-4 ring-[#C9A961]/20">
                          7
                        </div>
                        <div className="pt-1.5">
                          <p className="font-bold text-white text-lg">
                            Decisión
                          </p>
                          <p className="text-gray-300 text-sm mt-1">
                            Emisión de pronunciamientos o decisiones vinculantes
                            para resolver la disputa.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ==========================================
      FOOTER: QUIÉNES PUEDEN SOLICITARLO
  ========================================== */}
                <div className="mt-10 pt-8 border-t border-white/20">
                  <p className="text-[#C9A961] font-serif font-bold text-lg mb-4">
                    ¿Quiénes pueden solicitarlo?
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {jprdApplicants.map((item, i) => (
                      <span
                        key={i}
                        className="bg-[#254a8a] px-4 py-2 rounded-lg text-sm text-white border border-[#C9A961]/30 hover:border-[#C9A961] hover:bg-[#2f59a5] transition duration-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SERVICE 2: ARBITRAJE
      ========================================== */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B3B6F] mb-4">
                Arbitraje
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
                Mecanismo alternativo de solución de controversias mediante el
                cual las partes someten sus conflictos a uno o más árbitros
                independientes, quienes emiten un{" "}
                <strong>laudo con efectos vinculantes</strong>.
              </p>
              <Link
                href="/arbitraje"
                className="inline-flex items-center text-[#C9A961] font-semibold hover:text-[#1B3B6F] transition group mt-4"
              >
                Conocer más sobre Arbitraje
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Qué administramos */}
              <div className="bg-white p-8 rounded-xl shadow-md">
                <div className="w-12 h-12 bg-[#1B3B6F] rounded-lg flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-[#C9A961]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-serif font-bold text-[#1B3B6F] mb-4">
                  ¿Qué administramos?
                </h3>
                <ul className="space-y-2">
                  {arbitrajeAdministramos.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start text-sm text-gray-600"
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

              {/* Nuestros Servicios */}
              <div className="bg-white p-8 rounded-xl shadow-md">
                <div className="w-12 h-12 bg-[#1B3B6F] rounded-lg flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-[#C9A961]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-serif font-bold text-[#1B3B6F] mb-4">
                  Nuestros Servicios
                </h3>
                <ul className="space-y-2">
                  {arbitrajeServicios.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start text-sm text-gray-600"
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

              {/* Por qué elegirnos & Descargas */}
              <div className="bg-[#1B3B6F] text-white p-8 rounded-xl shadow-md flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-serif font-bold text-[#C9A961] mb-4">
                    ¿Por qué elegirnos?
                  </h3>
                  <ul className="space-y-3 mb-8">
                    {arbitrajePorQue.map((item, i) => (
                      <li key={i} className="flex items-center text-sm">
                        <svg
                          className="w-5 h-5 text-[#C9A961] mr-2 flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                          />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-white/20 pt-6">
                  <h4 className="font-bold mb-3 text-sm uppercase tracking-wider">
                    Descargas
                  </h4>
                  <div className="space-y-2">
                    <Link
                      href="/documentos/reglamento-arbitraje.pdf"
                      className="flex items-center text-sm text-gray-300 hover:text-[#C9A961] transition group"
                    >
                      <svg
                        className="w-4 h-4 mr-2 group-hover:translate-y-0.5 transition"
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
                      Reglamento
                    </Link>
                    <Link
                      href="/documentos/tarifario-arbitraje.pdf"
                      className="flex items-center text-sm text-gray-300 hover:text-[#C9A961] transition group"
                    >
                      <svg
                        className="w-4 h-4 mr-2 group-hover:translate-y-0.5 transition"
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
                      Tarifario
                    </Link>
                    <Link
                      href="/documentos/solicitud-arbitraje.pdf"
                      className="flex items-center text-sm text-gray-300 hover:text-[#C9A961] transition group"
                    >
                      <svg
                        className="w-4 h-4 mr-2 group-hover:translate-y-0.5 transition"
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
                      Solicitud de arbitraje
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==========================================
          SERVICE 3: CONSULTORÍA ESPECIALIZADA
      ========================================== */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B3B6F] mb-4">
                Consultoría Especializada
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
                No brindamos asesoría genérica. Somos expertos en áreas críticas
                que requieren respaldo técnico y patrimonial para maximizar el
                retorno y la seguridad de su inversión.
              </p>
              <Link
                href="/consultoria"
                className="inline-flex items-center text-[#C9A961] font-semibold hover:text-[#1B3B6F] transition group mt-4"
              >
                Conocer más sobre Consultoría
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>

            {/* Areas Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {consultoriaAreas.map((area, i) => (
                <div
                  key={i}
                  className="bg-gray-50 p-6 rounded-xl border border-gray-100 hover:border-[#C9A961] hover:shadow-lg transition duration-300"
                >
                  <h3 className="text-lg font-serif font-bold text-[#1B3B6F] mb-4 pb-2 border-b border-[#C9A961]/30">
                    {area.title}
                  </h3>
                  <ul className="space-y-2">
                    {area.items.map((item, j) => (
                      <li
                        key={j}
                        className="flex items-start text-sm text-gray-600"
                      >
                        <span className="w-1.5 h-1.5 bg-[#C9A961] rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* A quién asesoramos */}
            <div className="bg-[#1B3B6F] rounded-2xl p-8 lg:p-12 text-center">
              <h3 className="text-2xl font-serif font-bold text-white mb-6">
                ¿A quién asesoramos?
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {consultoriaClientes.map((cliente, i) => (
                  <span
                    key={i}
                    className="bg-white/10 backdrop-blur-sm text-white px-5 py-2 rounded-full text-sm font-medium border border-white/20 hover:bg-[#C9A961] hover:border-[#C9A961] hover:text-[#1B3B6F] transition duration-300 cursor-default"
                  >
                    {cliente}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B3B6F] mb-6">
              ¿Necesita asesoría especializada?
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              Nuestro equipo de expertos está listo para brindarle la solución
              más adecuada a sus necesidades. Contáctenos hoy mismo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contacto"
                className="inline-block bg-[#C9A961] hover:bg-[#b8984f] text-white font-semibold py-3 px-8 rounded-lg transition duration-300 shadow-md hover:shadow-lg"
              >
                Contáctenos
              </Link>
              <Link
                href="/tarifas"
                className="inline-block bg-transparent border-2 border-[#1B3B6F] text-[#1B3B6F] hover:bg-[#1B3B6F] hover:text-white font-semibold py-3 px-8 rounded-lg transition duration-300"
              >
                Ver Tarifas
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
