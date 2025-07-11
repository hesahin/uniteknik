const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="relative bg-blue-900 text-white overflow-hidden">
      {/* Industrial Background */}
      <div className="absolute inset-0">
        {/* Base background */}
        <div className="absolute inset-0 bg-blue-900"></div>
        
        {/* Dark Industrial Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="footer-grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ffffff" strokeWidth="0.5"/>
              </pattern>
              <pattern id="footer-industrial" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <rect width="80" height="80" fill="none"/>
                {/* Industrial elements */}
                <rect x="20" y="30" width="40" height="6" fill="none" stroke="#60a5fa" strokeWidth="0.6"/>
                <circle cx="25" cy="33" r="1.5" fill="#93c5fd" opacity="0.7"/>
                <circle cx="55" cy="33" r="1.5" fill="#93c5fd" opacity="0.7"/>
                <rect x="30" y="50" width="20" height="8" fill="none" stroke="#60a5fa" strokeWidth="0.6"/>
                <line x1="25" y1="33" x2="55" y2="33" stroke="#93c5fd" strokeWidth="0.4"/>
                <line x1="40" y1="36" x2="40" y2="50" stroke="#93c5fd" strokeWidth="0.4"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#footer-grid)"/>
            <rect width="100%" height="100%" fill="url(#footer-industrial)" opacity="0.6"/>
          </svg>
        </div>

        {/* Subtle decorative elements */}
        <div className="absolute top-10 left-10 w-16 h-16 border border-blue-700 rounded-lg rotate-12 opacity-30"></div>
        <div className="absolute top-20 right-20 w-12 h-12 border border-blue-800 rounded-full opacity-25"></div>
        <div className="absolute bottom-20 left-1/4 w-20 h-4 bg-blue-800 rounded-full opacity-40"></div>
        <div className="absolute bottom-10 right-16 w-8 h-8 bg-blue-700 rounded-lg rotate-45 opacity-35"></div>
      </div>

      <div className="relative z-10 section-container">
        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4 text-blue-300">Uniteknik</h3>
            <p className="text-blue-100 mb-6 leading-relaxed">
              Endüstriyel iklimlendirme sistemleri konusunda 15+ yıllık deneyimimizle 
              güvenilir çözüm ortağınız. Fabrika ve endüstriyel tesislerde kaliteli hizmet sunuyoruz.
            </p>
            <div className="flex flex-col space-y-3">
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+905321637795" className="text-blue-100 hover:text-white transition-colors">
                  +90 (532) 163 77 95
                </a>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-blue-100">info@uniteknik.com</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-blue-100">Bayraklı, İzmir</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-300">Hizmetlerimiz</h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-blue-100 hover:text-white transition-colors duration-300">
                  Montaj Hizmetleri
                </a>
              </li>
              <li>
                <a href="#services" className="text-blue-100 hover:text-white transition-colors duration-300">
                  Bakım Hizmetleri
                </a>
              </li>
              <li>
                <a href="#services" className="text-blue-100 hover:text-white transition-colors duration-300">
                  Onarım Hizmetleri
                </a>
              </li>
              <li>
                <a href="#contact" className="text-blue-100 hover:text-white transition-colors duration-300">
                  Ücretsiz Keşif
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-blue-300">Hızlı Linkler</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-blue-100 hover:text-white transition-colors duration-300">
                  Ana Sayfa
                </a>
              </li>
              <li>
                <a href="#about" className="text-blue-100 hover:text-white transition-colors duration-300">
                  Hakkımızda
                </a>
              </li>
              <li>
                <a href="#services" className="text-blue-100 hover:text-white transition-colors duration-300">
                  Hizmetlerimiz
                </a>
              </li>
              <li>
                <a href="#contact" className="text-blue-100 hover:text-white transition-colors duration-300">
                  İletişim
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-blue-800"></div>

        {/* Bottom Footer */}
        <div className="py-6 flex flex-col md:flex-row justify-between items-center">
          <div className="text-blue-200 text-sm mb-4 md:mb-0">
            © {currentYear} Uniteknik. Tüm hakları saklıdır.
          </div>

          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-blue-200 hover:text-white transition-colors duration-300 group"
            aria-label="Başa dön"
          >
            <span className="text-sm">Başa Dön</span>
            <svg 
              className="w-4 h-4 group-hover:-translate-y-1 transition-transform duration-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>

        {/* Social Links Section (Optional) */}
        <div className="border-t border-blue-800 pt-6 pb-4">
          <div className="text-center">
            <h5 className="text-blue-300 font-medium mb-3">Bizi Takip Edin</h5>
            <div className="flex justify-center space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-300"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-300"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.618 5.367 11.987 11.988 11.987s11.987-5.369 11.987-11.987C24.014 5.367 18.635.001 12.017.001zm0 21.165c-5.057 0-9.177-4.119-9.177-9.178 0-5.057 4.12-9.177 9.177-9.177s9.178 4.119 9.178 9.177c0 5.059-4.121 9.178-9.178 9.178z"/>
                  <path d="M16.408 5.595h-8.816c-1.101 0-1.997.896-1.997 1.997v8.816c0 1.101.896 1.997 1.997 1.997h8.816c1.101 0 1.997-.896 1.997-1.997V7.592c0-1.101-.896-1.997-1.997-1.997zM12 16.946c-2.731 0-4.946-2.215-4.946-4.946S9.269 7.054 12 7.054s4.946 2.215 4.946 4.946-2.215 4.946-4.946 4.946zm5.162-8.946c-.584 0-1.054-.471-1.054-1.054s.471-1.054 1.054-1.054 1.054.471 1.054 1.054-.471 1.054-1.054 1.054z"/>
                  <circle cx="12" cy="12" r="3.178"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 