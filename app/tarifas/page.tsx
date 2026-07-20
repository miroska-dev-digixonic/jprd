import Link from "next/link";

export default function TarifasPage() {
  // Fee tiers data for easy maintenance
  const feeTiers = [
    { range: "Hasta 10,000", admin: "S/ 500.00", arbitros: "S/ 1,500.00" },
    { range: "10,001 - 50,000", admin: "S/ 800.00", arbitros: "S/ 3,000.00" },
    {
      range: "50,001 - 100,000",
      admin: "S/ 1,200.00",
      arbitros: "S/ 5,000.00",
    },
    {
      range: "100,001 - 500,000",
      admin: "S/ 2,500.00",
      arbitros: "S/ 10,000.00",
    },
    {
      range: "Más de 500,000",
      admin: "1% de la cuantía",
      arbitros: "A convenir",
    },
  ];

  // Download documents data
  const documents = [
    {
      title: "Reglamento de Tarifas",
      size: "PDF - 450 KB",
      href: "/documentos/reglamento-tarifas.pdf",
      color: "border-[#C9A961]",
    },
    {
      title: "Formato de Solicitud",
      size: "PDF - 120 KB",
      href: "/documentos/solicitud-arbitraje.pdf",
      color: "border-[#1B3B6F]",
    },
    {
      title: "Cuenta Bancaria",
      size: "PDF - 80 KB",
      href: "/documentos/cuenta-bancaria.pdf",
      color: "border-[#C9A961]",
    },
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
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Tarifas
          </h1>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto">
            Transparencia y competitividad en nuestros costos administrativos y
            honorarios.
          </p>
        </div>
      </section>

      {/* Intro & Fee Table Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <span className="text-[#C9A961] font-medium text-sm uppercase tracking-wider mb-2 block">
              Costos del Servicio
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1B3B6F] mb-6">
              Aranceles y Tarifas
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Nuestros costos se calculan en base a la cuantía de la
              controversia. A continuación, presentamos un referencial de los
              costos administrativos y los depósitos para los honorarios de los
              árbitros. Para el detalle exacto, por favor descargue nuestro
              Reglamento de Tarifas oficial.
            </p>
          </div>

          {/* Fee Table */}
          <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#1B3B6F] text-white">
                    <th className="p-4 md:p-6 font-serif font-bold text-lg border-b border-gray-700 min-w-[200px]">
                      Cuantía (S/)
                    </th>
                    <th className="p-4 md:p-6 font-serif font-bold text-lg border-b border-gray-700 min-w-[200px]">
                      Costo Administrativo
                    </th>
                    <th className="p-4 md:p-6 font-serif font-bold text-lg border-b border-gray-700 min-w-[250px]">
                      Depósito Árbitros (Referencial)
                    </th>
                  </tr>
                </thead>
                <tbody className="text-gray-700">
                  {feeTiers.map((tier, index) => (
                    <tr
                      key={index}
                      className={`border-b border-gray-200 transition-colors ${
                        index % 2 === 1
                          ? "bg-gray-50 hover:bg-gray-100"
                          : "hover:bg-gray-50"
                      }`}
                    >
                      <td className="p-4 md:p-6 font-semibold text-[#1B3B6F]">
                        {tier.range}
                      </td>
                      <td className="p-4 md:p-6 font-medium">{tier.admin}</td>
                      <td className="p-4 md:p-6 text-gray-600">
                        {tier.arbitros}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-gray-50 p-4 md:p-6 text-sm text-gray-500 border-t border-gray-200 flex items-start gap-2">
              <svg
                className="w-5 h-5 text-[#C9A961] flex-shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>
                Los montos están expresados en Soles (S/) e incluyen IGV. Esta
                tabla es referencial. Para montos exactos, consulte el
                Reglamento de Tarifas vigente.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Downloads Section */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-[#1B3B6F] mb-4">
              Documentación Oficial
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Descargue los documentos oficiales que rigen nuestros costos y
              procedimientos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {documents.map((doc, index) => (
              <div
                key={index}
                className={`bg-white p-8 rounded-xl shadow-md border-t-4 ${doc.color} hover:shadow-xl transition duration-300 flex flex-col items-center text-center group`}
              >
                <svg
                  className="w-16 h-16 text-red-600 mb-4 group-hover:scale-110 transition-transform duration-300"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
                </svg>
                <h3 className="text-xl font-serif font-bold text-[#1B3B6F] mb-2">
                  {doc.title}
                </h3>
                <p className="text-gray-500 text-sm mb-6">{doc.size}</p>
                <Link
                  href={doc.href}
                  download
                  className="mt-auto inline-flex items-center px-6 py-2 bg-[#1B3B6F] hover:bg-[#254a8a] text-white font-medium rounded-lg transition duration-300 shadow-sm hover:shadow-md"
                >
                  <svg
                    className="w-4 h-4 mr-2"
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
                  Descargar
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Info Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto bg-gray-50 rounded-xl p-8 lg:p-12 border-l-4 border-[#C9A961] shadow-sm">
            <h3 className="text-2xl font-serif font-bold text-[#1B3B6F] mb-8 flex items-center gap-3">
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
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
              </svg>
              Medios de Pago
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {/* Bank Details */}
              <div>
                <h4 className="font-bold text-gray-800 mb-4 text-lg">
                  Depósito Bancario
                </h4>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">
                      Banco
                    </p>
                    <p className="text-gray-800 font-semibold text-lg">
                      Banco de Crédito del Perú (BCP)
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">
                      Cuenta Corriente Soles
                    </p>
                    <p className="text-[#1B3B6F] font-mono font-bold text-xl bg-white inline-block px-3 py-1 rounded border border-gray-200">
                      191-1234567-0-00
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">
                      CCI
                    </p>
                    <p className="text-[#1B3B6F] font-mono font-bold text-lg bg-white inline-block px-3 py-1 rounded border border-gray-200">
                      00219100123456700011
                    </p>
                  </div>
                </div>
              </div>

              {/* Account Holder & Contact */}
              <div className="flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-gray-800 mb-4 text-lg">
                    Titular de la Cuenta
                  </h4>
                  <p className="text-gray-800 font-semibold leading-relaxed bg-white p-4 rounded-lg border border-gray-200">
                    CENTRO DE ARBITRAJE CONSULTORES E INVERSIONES JPRD SAC
                  </p>
                </div>

                <div className="mt-8 md:mt-0">
                  <p className="text-gray-600 mb-2">
                    Envíe el comprobante de pago a:
                  </p>
                  <a
                    href="mailto:pagos@centroarbitraje.com"
                    className="inline-flex items-center text-[#C9A961] font-bold text-lg hover:text-[#1B3B6F] transition group"
                  >
                    <svg
                      className="w-5 h-5 mr-2 group-hover:-translate-y-0.5 transition"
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
                    pagos@centroarbitraje.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
