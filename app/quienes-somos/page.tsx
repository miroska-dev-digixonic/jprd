import Link from 'next/link';

export default function QuienesSomosPage() {
  // Data extracted directly from the PDF for "Why Choose Us"
  const whyChooseUs = [
    { title: 'Transparencia', desc: 'Procesos claros y auditables en cada etapa.' },
    { title: 'Independencia', desc: 'Imparcialidad absoluta en la resolución de conflictos.' },
    { title: 'Especialistas', desc: 'Árbitros y adjudicadores de alto nivel técnico y jurídico.' },
    { title: 'Plazos eficientes', desc: 'Agilidad procesal para evitar la paralización de proyectos.' },
    { title: 'Atención personalizada', desc: 'Acompañamiento cercano y adaptado a su necesidad.' },
  ];

  // Target audience extracted directly from the PDF
  const targetAudience = [
    'Municipalidades',
    'Gobiernos Regionales',
    'Ministerios',
    'Empresas constructoras',
    'Consultoras',
    'Contratistas',
  ];

  // Institutional values
  const values = [
    { name: 'Integridad', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
    { name: 'Transparencia', icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' },
    { name: 'Imparcialidad', icon: 'M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3' },
    { name: 'Independencia', icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' },
    { name: 'Ética', icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z' },
    { name: 'Eficiencia', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#1B3B6F] to-[#254a8a] text-white py-16 lg:py-24 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
            Quiénes Somos
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Excelencia, transparencia e innovación al servicio de la infraestructura nacional.
          </p>
        </div>
      </section>

      {/* Introduction Section (Enhanced with PDF info) */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-[#C9A961] font-medium text-sm uppercase tracking-wider mb-2 block">
              Nuestra Institución
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B3B6F] mb-6">
              Centro de Arbitraje, Consultores e Inversiones
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Somos una institución especializada en la administración de mecanismos alternativos de solución de controversias. 
              Brindamos un marco de <strong>seguridad jurídica y eficiencia técnica</strong> para la ejecución exitosa de obras públicas y privadas en el Perú.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Nuestro portafolio se centra en tres pilares fundamentales: <strong>Arbitraje</strong>, <strong>Consultoría Especializada</strong> y, como nuestro servicio principal, las <strong>Juntas de Prevención y Resolución de Disputas (JPRD)</strong>, diseñadas para prevenir conflictos y evitar la paralización de proyectos.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Mission Card */}
            <div className="bg-white p-8 lg:p-10 rounded-lg shadow-md border-t-4 border-[#C9A961] hover:shadow-xl transition duration-300">
              <div className="w-16 h-16 bg-[#1B3B6F] rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-[#C9A961]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#1B3B6F] mb-4">Misión</h3>
              <p className="text-gray-600 leading-relaxed">
                Brindar servicios especializados de administración de JPRD y arbitraje, promoviendo soluciones técnicas, eficientes, imparciales y transparentes. Garantizamos la seguridad jurídica y la continuidad de los proyectos de infraestructura.
              </p>
            </div>

            {/* Vision Card */}
            <div className="bg-white p-8 lg:p-10 rounded-lg shadow-md border-t-4 border-[#1B3B6F] hover:shadow-xl transition duration-300">
              <div className="w-16 h-16 bg-[#C9A961] rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#1B3B6F] mb-4">Visión</h3>
              <p className="text-gray-600 leading-relaxed">
                Ser la institución referente a nivel nacional en la administración de Juntas de Prevención y Resolución de Disputas, reconocida por su excelencia, transparencia, innovación y contribución al desarrollo de la infraestructura del país.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us (Directly from PDF) */}
      <section className="py-16 lg:py-20 bg-[#1B3B6F] text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-[#C9A961] font-medium text-sm uppercase tracking-wider mb-2 block">
              Nuestra Propuesta de Valor
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold">¿Por qué elegirnos?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="bg-[#254a8a] p-6 rounded-lg text-center hover:bg-[#2f59a5] transition duration-300 border border-[#C9A961]/20">
                <h4 className="text-[#C9A961] font-serif font-bold text-lg mb-2">{item.title}</h4>
                <p className="text-gray-300 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Audience (Directly from PDF Consultoría section) */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <span className="text-[#C9A961] font-medium text-sm uppercase tracking-wider mb-2 block">
              Alcance
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B3B6F] mb-4">
              ¿A quién asesoramos y servimos?
            </h2>
            <p className="text-gray-600">
              Brindamos respaldo patrimonial y seguridad jurídica a los principales actores del desarrollo nacional.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-5xl mx-auto">
            {targetAudience.map((audience, index) => (
              <div key={index} className="flex items-center justify-center p-4 bg-gray-50 rounded-lg border border-gray-100 hover:border-[#C9A961] hover:shadow-md transition duration-300">
                <span className="text-[#1B3B6F] font-semibold text-center text-sm">{audience}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section (Condensed for impact) */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B3B6F] mb-4">
              Valores Institucionales
            </h2>
            <p className="text-gray-600">
              Los pilares fundamentales que guían cada una de nuestras decisiones y actuaciones.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300 group">
                <div className="w-12 h-12 bg-[#1B3B6F] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#C9A961] transition duration-300">
                  <svg className="w-6 h-6 text-[#C9A961] group-hover:text-white transition duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={value.icon} />
                  </svg>
                </div>
                <h4 className="font-serif font-bold text-[#1B3B6F] group-hover:text-[#C9A961] transition duration-300">
                  {value.name}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#1B3B6F] text-white text-center border-t border-[#C9A961]/30">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-3xl font-serif font-bold mb-4">¿Necesita asesoría especializada?</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Nuestro equipo de expertos está listo para ayudarle a garantizar el éxito y la continuidad de su proyecto.
          </p>
          <Link 
            href="/contacto" 
            className="inline-block bg-[#C9A961] hover:bg-[#b8984f] text-white font-semibold py-3 px-8 rounded-lg transition duration-300 shadow-md hover:shadow-lg"
          >
            Contáctenos hoy mismo
          </Link>
        </div>
      </section>
    </div>
  );
}