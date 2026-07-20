"use client";

import { useState, ChangeEvent, DragEvent } from "react";

export default function MesaDePartesPage() {
  const [formData, setFormData] = useState({
    nombre: "",
    documento: "", // DNI or RUC
    email: "",
    asunto: "",
    descripcion: "",
  });
  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    setFiles((prev) => [...prev, ...droppedFiles]);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setFiles((prev) => [...prev, ...selectedFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submission
    alert(
      "✅ Frontend Mock: Documento enviado exitosamente. (Conectar con backend aquí)",
    );
    setFormData({
      nombre: "",
      documento: "",
      email: "",
      asunto: "",
      descripcion: "",
    });
    setFiles([]);
  };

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
            Mesa de Partes Virtual
          </h1>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto">
            Recepción electrónica de documentos, solicitudes y escritos las 24
            horas del día.
          </p>
        </div>
      </section>

      {/* Instructions Section */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-serif font-bold text-[#1B3B6F] mb-4">
                ¿Cómo presentar sus documentos?
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Siga estos sencillos pasos para registrar sus escritos en
                nuestra Mesa de Partes Virtual.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Step 1 */}
              <div className="bg-white p-8 rounded-lg shadow-md text-center relative pt-12">
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-[#C9A961] text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
                  1
                </div>
                <h3 className="text-xl font-serif font-bold text-[#1B3B6F] mb-3">
                  Prepare sus Documentos
                </h3>
                <p className="text-gray-600 text-sm">
                  Asegúrese de que sus archivos estén en formato PDF y no
                  excedan el tamaño máximo permitido por archivo.
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-white p-8 rounded-lg shadow-md text-center relative pt-12">
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-[#C9A961] text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
                  2
                </div>
                <h3 className="text-xl font-serif font-bold text-[#1B3B6F] mb-3">
                  Complete el Formulario
                </h3>
                <p className="text-gray-600 text-sm">
                  Llene los datos del solicitante, detalle el asunto y adjunte
                  los documentos correspondientes.
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-white p-8 rounded-lg shadow-md text-center relative pt-12">
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-[#C9A961] text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
                  3
                </div>
                <h3 className="text-xl font-serif font-bold text-[#1B3B6F] mb-3">
                  Reciba su Constancia
                </h3>
                <p className="text-gray-600 text-sm">
                  Una vez enviado, recibirá un correo con el número de
                  expediente y la constancia de recepción.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form / Portal Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto bg-gray-50 rounded-xl shadow-lg p-8 lg:p-12 border-t-8 border-[#1B3B6F]">
            <div className="text-center mb-8">
              <svg
                className="w-16 h-16 text-[#C9A961] mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
              <h2 className="text-3xl font-serif font-bold text-[#1B3B6F]">
                Envío de Documentos
              </h2>
              <p className="text-gray-600 mt-2">
                Complete el formulario a continuación para registrar su
                documento.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Nombre */}
                <div>
                  <label
                    htmlFor="nombre"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Nombre Completo / Razón Social *
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A961] focus:border-[#C9A961] transition outline-none"
                  />
                </div>

                {/* Documento (DNI/RUC) */}
                <div>
                  <label
                    htmlFor="documento"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    DNI / RUC *
                  </label>
                  <input
                    type="text"
                    id="documento"
                    name="documento"
                    value={formData.documento}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A961] focus:border-[#C9A961] transition outline-none"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Correo Electrónico *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A961] focus:border-[#C9A961] transition outline-none"
                  />
                </div>

                {/* Asunto */}
                <div>
                  <label
                    htmlFor="asunto"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Asunto *
                  </label>
                  <input
                    type="text"
                    id="asunto"
                    name="asunto"
                    value={formData.asunto}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A961] focus:border-[#C9A961] transition outline-none"
                  />
                </div>
              </div>

              {/* Descripción */}
              <div>
                <label
                  htmlFor="descripcion"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Descripción Breve
                </label>
                <textarea
                  id="descripcion"
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C9A961] focus:border-[#C9A961] transition outline-none"
                ></textarea>
              </div>

              {/* File Upload Area */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Adjuntar Documentos (PDF) *
                </label>
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    isDragging
                      ? "border-[#C9A961] bg-[#C9A961]/5"
                      : "border-gray-300 hover:border-[#C9A961] hover:bg-gray-50"
                  }`}
                >
                  <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    stroke="currentColor"
                    fill="none"
                    viewBox="0 0 48 48"
                  >
                    <path
                      d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <p className="mt-2 text-sm text-gray-600">
                    <span className="font-medium text-[#1B3B6F] hover:text-[#C9A961] cursor-pointer">
                      Haga clic para subir
                    </span>{" "}
                    o arrastre y suelte sus archivos aquí
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    PDF hasta 10MB por archivo
                  </p>
                  <input
                    type="file"
                    multiple
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="mt-4 inline-block cursor-pointer"
                  >
                    <span className="sr-only">Choose files</span>
                  </label>
                </div>

                {/* Selected Files List */}
                {files.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {files.map((file, index) => (
                      <li
                        key={index}
                        className="flex items-center justify-between bg-white border border-gray-200 rounded-md px-4 py-2"
                      >
                        <div className="flex items-center space-x-3">
                          <svg
                            className="w-5 h-5 text-red-500"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="text-sm text-gray-700 truncate max-w-xs">
                            {file.name}
                          </span>
                          <span className="text-xs text-gray-500">
                            ({(file.size / 1024 / 1024).toFixed(2)} MB)
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className="text-gray-400 hover:text-red-500 transition"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full md:w-auto bg-[#1B3B6F] hover:bg-[#254a8a] text-white font-semibold py-3 px-8 rounded-lg transition duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                  Registrar Documento
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Horario de Atención */}
      <section className="py-12 bg-[#1B3B6F] text-white text-center">
        <div className="container mx-auto px-4 lg:px-8">
          <h3 className="text-2xl font-serif font-bold mb-2">
            Horario de Atención de Mesa de Partes
          </h3>
          <p className="text-[#C9A961] font-medium text-lg">
            Lunes a Viernes: 8:00 AM - 6:00 PM | Sábados: 9:00 AM - 1:00 PM
          </p>
          <p className="text-gray-300 text-sm mt-2">
            La recepción virtual está disponible las 24 horas, los documentos
            recibidos fuera de horario se registrarán al día siguiente hábil.
          </p>
        </div>
      </section>
    </div>
  );
}
