import React, { useState } from 'react';

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Main Navbar Wrapper */}
      <div className="relative max-w-5xl mx-auto my-8 px-4">
        <nav className="bg-gray-100 p-4 rounded-2xl shadow-[8px_8px_16px_#d1d9e6,_-8px_-8px_16px_#ffffff] flex justify-between items-center w-full">
          {/* Portfolio Branding */}
          <div className="text-gray-800 font-extrabold text-xl tracking-wide select-none flex items-center gap-1.5">
            <span className="text-blue-500">‹</span>Brijendra Baghel <span className="text-blue-500">/›</span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex space-x-6">
            <a
              href="#work"
              className="px-5 py-2 rounded-xl text-gray-600 font-medium bg-gray-100 shadow-[4px_4px_8px_#d1d9e6,_-4px_-4px_8px_#ffffff] hover:shadow-[inset_2px_2px_4px_#d1d9e6,_inset_-2px_-2px_4px_#ffffff] hover:text-blue-600 transition-all duration-200"
            >
              Work
            </a>
            <a
              href="#skills"
              className="px-5 py-2 rounded-xl text-gray-600 font-medium bg-gray-100 shadow-[4px_4px_8px_#d1d9e6,_-4px_-4px_8px_#ffffff] hover:shadow-[inset_2px_2px_4px_#d1d9e6,_inset_-2px_-2px_4px_#ffffff] hover:text-blue-600 transition-all duration-200"
            >
              Skills
            </a>
            <a
              href="#about"
              className="px-5 py-2 rounded-xl text-gray-600 font-medium bg-gray-100 shadow-[4px_4px_8px_#d1d9e6,_-4px_-4px_8px_#ffffff] hover:shadow-[inset_2px_2px_4px_#d1d9e6,_inset_-2px_-2px_4px_#ffffff] hover:text-blue-600 transition-all duration-200"
            >
              About
            </a>
            <a
              href="#contact"
              className="px-5 py-2 rounded-xl text-gray-600 font-medium bg-gray-100 shadow-[4px_4px_8px_#d1d9e6,_-4px_-4px_8px_#ffffff] hover:shadow-[inset_2px_2px_4px_#d1d9e6,_inset_-2px_-2px_4px_#ffffff] hover:text-blue-600 transition-all duration-200"
            >
              Contact
            </a>
          </div>

          {/* Desktop Action Button & Mobile Hamburger */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="hidden md:flex px-6 py-2 rounded-xl bg-gray-100 text-blue-600 font-semibold shadow-[4px_4px_8px_#d1d9e6,_-4px_-4px_8px_#ffffff] hover:shadow-[inset_2px_2px_4px_#d1d9e6,_inset_-2px_-2px_4px_#ffffff] active:scale-98 transition-all duration-200 focus:outline-none items-center gap-2"
            >
              <span>Resume</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden p-3 rounded-xl bg-gray-100 text-gray-600 shadow-[4px_4px_8px_#d1d9e6,_-4px_-4px_8px_#ffffff] active:shadow-[inset_2px_2px_4px_#d1d9e6,_inset_-2px_-2px_4px_#ffffff] transition-all duration-200 focus:outline-none"
              aria-label="Toggle Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile Sidebar Overlay */}
        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 opacity-100 transition-opacity duration-300"
            onClick={closeMobileMenu}
          />
        )}

        {/* Mobile Sidebar */}
        <aside
          className={`fixed top-0 right-0 h-screen w-72 bg-gray-100 z-50 p-6 shadow-[-8px_0_24px_rgba(209,217,230,0.6)] transform transition-transform duration-300 ease-in-out flex flex-col justify-between ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            {/* Close Button */}
            <div className="flex justify-end mb-8">
              <button
                onClick={closeMobileMenu}
                className="p-3 rounded-xl bg-gray-100 text-gray-600 shadow-[4px_4px_8px_#d1d9e6,_-4px_-4px_8px_#ffffff] active:shadow-[inset_2px_2px_4px_#d1d9e6,_inset_-2px_-2px_4px_#ffffff] transition-all duration-200 focus:outline-none"
                aria-label="Close Menu"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Mobile Navigation Links */}
            <nav className="flex flex-col space-y-5">
              <a
                href="#work"
                onClick={closeMobileMenu}
                className="px-4 py-3 rounded-xl text-gray-600 font-medium bg-gray-100 shadow-[3px_3px_6px_#d1d9e6,_-3px_-3px_6px_#ffffff] hover:text-blue-600 transition-all duration-200"
              >
                Work
              </a>
              <a
                href="#skills"
                onClick={closeMobileMenu}
                className="px-4 py-3 rounded-xl text-gray-600 font-medium bg-gray-100 shadow-[3px_3px_6px_#d1d9e6,_-3px_-3px_6px_#ffffff] hover:text-blue-600 transition-all duration-200"
              >
                Skills
              </a>
              <a
                href="#about"
                onClick={closeMobileMenu}
                className="px-4 py-3 rounded-xl text-gray-600 font-medium bg-gray-100 shadow-[3px_3px_6px_#d1d9e6,_-3px_-3px_6px_#ffffff] hover:text-blue-600 transition-all duration-200"
              >
                About
              </a>
              <a
                href="#contact"
                onClick={closeMobileMenu}
                className="px-4 py-3 rounded-xl text-gray-600 font-medium bg-gray-100 shadow-[3px_3px_6px_#d1d9e6,_-3px_-3px_6px_#ffffff] hover:text-blue-600 transition-all duration-200"
              >
                Contact
              </a>
            </nav>
          </div>

          {/* Mobile Resume CTA */}
          <div className="mb-4">
            <a
              href="#"
              onClick={closeMobileMenu}
              className="w-full flex justify-center px-6 py-3 rounded-xl bg-gray-100 text-blue-600 font-semibold shadow-[4px_4px_8px_#d1d9e6,_-4px_-4px_8px_#ffffff] active:shadow-[inset_2px_2px_4px_#d1d9e6,_inset_-2px_-2px_4px_#ffffff] transition-all duration-200 items-center gap-2"
            >
              <span>Download Resume</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}