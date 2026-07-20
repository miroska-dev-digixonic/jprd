'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/quienes-somos', label: 'Quiénes somos' },
  { href: '/organigrama', label: 'Organigrama' },
  { 
    href: '/servicios', 
    label: 'Servicios',
    submenu: [
      { href: '/arbitraje', label: 'Arbitraje', icon: 'M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3' },
      { href: '/jprd', label: 'JPRD', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4', badge: 'Principal' },
      { href: '/consultoria', label: 'Consultoría', icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
    ]
  },
  { href: '/tarifas', label: 'Tarifas' },
  { href: '/mesa-de-partes', label: 'Mesa de partes virtual' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [serviciosOpen, setServiciosOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <header className="bg-[#1B3B6F] text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <img 
                src="/assets/images/logo.svg" 
                alt="Centro de Arbitraje" 
                className="h-12 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <div 
                key={item.href}
                className="relative"
                onMouseEnter={() => item.submenu && setServiciosOpen(true)}
                onMouseLeave={() => item.submenu && setServiciosOpen(false)}
              >
                {item.submenu ? (
                  <>
                    <button
                      className={`px-4 py-2 transition font-medium flex items-center gap-1 ${
                        isActive(item.href) || item.submenu.some(sub => isActive(sub.href))
                          ? 'text-[#C9A961] border-b-2 border-[#C9A961] font-bold'
                          : 'text-white hover:text-[#C9A961]'
                      }`}
                    >
                      {item.label}
                      <svg 
                        className={`w-4 h-4 transition-transform ${serviciosOpen ? 'rotate-180' : ''}`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    
                    {/* Dropdown Menu */}
                    <div 
                      className={`absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden transition-all duration-200 ${
                        serviciosOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                      }`}
                    >
                      <div className="py-2">
                        {item.submenu.map((subItem) => (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition group"
                            onClick={() => setServiciosOpen(false)}
                          >
                            <div className="w-10 h-10 rounded-lg bg-[#1B3B6F] flex items-center justify-center flex-shrink-0 group-hover:bg-[#C9A961] transition">
                              <svg className="w-5 h-5 text-[#C9A961] group-hover:text-white transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={subItem.icon} />
                              </svg>
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-[#1B3B6F] group-hover:text-[#1B3B6F]">
                                  {subItem.label}
                                </span>
                                {subItem.badge && (
                                  <span className="text-xs bg-[#C9A961] text-[#1B3B6F] px-2 py-0.5 rounded-full font-bold">
                                    {subItem.badge}
                                  </span>
                                )}
                              </div>
                            </div>
                            <svg className="w-5 h-5 text-gray-400 group-hover:text-[#C9A961] transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </Link>
                        ))}
                      </div>
                      <div className="border-t border-gray-100 px-4 py-3 bg-gray-50">
                        <Link 
                          href="/servicios" 
                          className="text-sm text-[#1B3B6F] font-semibold hover:text-[#C9A961] transition flex items-center gap-1"
                          onClick={() => setServiciosOpen(false)}
                        >
                          Ver todos los servicios
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={`px-4 py-2 transition font-medium ${
                      isActive(item.href)
                        ? 'text-[#C9A961] border-b-2 border-[#C9A961] font-bold'
                        : 'text-white hover:text-[#C9A961]'
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white focus:outline-none p-2"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
          >
            <svg 
              className="w-8 h-8" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M6 18L18 6M6 6l12 12" 
                />
              ) : (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M4 6h16M4 12h16M4 18h16" 
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div 
          className={`lg:hidden pb-6 border-t border-gray-700 pt-4 transition-all duration-300 ${
            mobileMenuOpen ? 'block' : 'hidden'
          }`}
        >
          <nav className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2 rounded transition ${
                    isActive(item.href)
                      ? 'bg-[#254a8a] text-[#C9A961] font-bold'
                      : 'hover:bg-[#254a8a] text-white'
                  }`}
                >
                  {item.label}
                </Link>
                {/* Mobile Submenu */}
                {item.submenu && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.submenu.map((subItem) => (
                      <Link
                        key={subItem.href}
                        href={subItem.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2 block px-4 py-2 rounded text-sm hover:bg-[#254a8a] text-gray-300"
                      >
                        <span>{subItem.label}</span>
                        {subItem.badge && (
                          <span className="text-xs bg-[#C9A961] text-[#1B3B6F] px-2 py-0.5 rounded-full font-bold">
                            {subItem.badge}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}