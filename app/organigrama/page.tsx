"use client";

import { useState } from "react";

const documentsConfig = [
  {
    id: "organigrama",
    title: "Organigrama",
    description:
      "Descarga el organigrama institucional de nuestro Centro de Arbitraje.",
    fileName: "organigrama.pdf",
  },
  {
    id: "codigo-etica",
    title: "Código de Ética",
    description: "Conoce nuestros principios éticos y valores institucionales.",
    fileName: "codigo-de-etica.pdf",
  },
  {
    id: "estatuto",
    title: "Estatuto",
    description: "Consulta el estatuto institucional de nuestro Centro.",
    fileName: "estatuto.pdf",
  },
  {
    id: "reglamento",
    title: "Reglamento Interno",
    description: "Descarga el reglamento interno de funcionamiento.",
    fileName: "reglamento-interno.pdf",
  },
  {
    id: "certificados",
    title: "Certificados Internacionales",
    description:
      "Conoce nuestras certificaciones y acreditaciones internacionales.",
    fileName: "certificados-internacionales.pdf",
  },
  {
    id: "calidad",
    title: "Herramientas de Gestión de Calidad",
    description:
      "Descarga las herramientas de gestión de calidad y políticas antisoborno sujetas a auditoría.",
    fileName: "gestion-calidad-antisoborno.pdf",
  },
];

export default function OrganigramaPage() {
  const [activeTab, setActiveTab] = useState(documentsConfig[0].id);

  // Find the currently active document data
  const activeDoc =
    documentsConfig.find((doc) => doc.id === activeTab) || documentsConfig[0];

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
            Documentación Institucional
          </h1>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto">
            Accede a documentos esenciales, reglamentos y otros que rigen los
            mecanismos de solución de controversias de nuestro Centro.
          </p>
        </div>
      </section>

      {/* Main Content with Sidebar Navigation */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Sidebar Navigation */}
              <div className="lg:col-span-1">
                <nav className="space-y-2" id="sidebar-nav">
                  {documentsConfig.map((doc) => (
                    <button
                      key={doc.id}
                      onClick={() => setActiveTab(doc.id)}
                      className={`w-full text-left px-6 py-4 font-medium rounded transition duration-300 ${
                        activeTab === doc.id
                          ? "bg-[#1B3B6F] text-white shadow-md"
                          : "bg-[#254a8a] text-white hover:bg-[#2f59a5]"
                      }`}
                    >
                      {doc.title}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Content Area */}
              <div className="lg:col-span-3">
                <div className="bg-white rounded-lg shadow-sm p-8 lg:p-12 min-h-[400px] flex flex-col justify-center">
                  {/* Dynamic Content based on activeTab */}
                  <div className="flex items-start space-x-4 mb-6">
                    <svg
                      className="w-12 h-12 text-red-600 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
                    </svg>
                    <div>
                      <h2 className="text-2xl font-serif font-bold text-[#1B3B6F] mb-2">
                        Ver {activeDoc.title}
                      </h2>
                      <p className="text-gray-600 mb-8">
                        {activeDoc.description}
                      </p>

                      <a
                        href={`/documentos/${activeDoc.fileName}`}
                        download
                        className="inline-flex items-center px-6 py-3 bg-[#C9A961] hover:bg-[#b8984f] text-white font-semibold rounded transition duration-300 shadow-sm hover:shadow-md"
                      >
                        <svg
                          className="w-5 h-5 mr-2"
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
                        Descargar PDF
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
