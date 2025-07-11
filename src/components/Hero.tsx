'use client';

import { useEffect, useState } from 'react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center bg-white overflow-hidden">
      {/* Single Clean HVAC Background */}
      <div className="absolute inset-0">
        {/* Main HVAC Background Image */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop&crop=center"
            alt="Industrial HVAC Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-700/75 via-gray-600/70 to-gray-700/75"></div>
        </div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 section-container">
        <div className="max-w-4xl mx-auto text-center">
          {/* Text Background Panel */}
          <div className="bg-black/40 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl">
          
          {/* Badge */}
          <div className={`inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 mb-8 shadow-sm transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            <span className="text-white font-medium text-sm">15+ Yıllık Deneyim</span>
          </div>

          {/* Main Heading */}
          <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-white">
              Endüstriyel
              <br />
              <span className="text-blue-300">İklimlendirme</span>
              <br />
              Çözümleri
            </h1>
          </div>

          {/* Subtitle */}
          <div className={`transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="text-xl md:text-2xl text-blue-100 mb-12 leading-relaxed max-w-3xl mx-auto">
              Fabrika ve endüstriyel tesislerde profesyonel iklimlendirme hizmetleri.
              <br />
              <span className="font-semibold text-white">Montaj, Bakım ve Onarım</span>
            </p>
          </div>

          {/* CTA Buttons */}
          <div className={`flex flex-col sm:flex-row gap-4 justify-center mb-16 transition-all duration-700 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:bg-blue-700 shadow-lg hover:shadow-xl"
            >
              Ücretsiz Keşif Al
            </button>
            
            <button
              onClick={() => scrollToSection('services')}
              className="bg-white/20 text-white border-2 border-white/50 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:bg-white/30 shadow-sm backdrop-blur-sm"
            >
              Hizmetlerimiz
            </button>
          </div>

          {/* Stats */}
          <div className={`grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto transition-all duration-700 delay-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {[
              { stat: '15+', label: 'Yıl Deneyim' },
              { stat: '500+', label: 'Tamamlanan Proje' },
              { stat: '7/24', label: 'Teknik Destek' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg p-6 shadow-md border border-white/30">
                  <div className="text-3xl font-bold text-blue-300 mb-2">
                    {item.stat}
                  </div>
                  <div className="text-white font-medium">{item.label}</div>
                </div>
              </div>
            ))}
          </div>
          
          </div> {/* End of Text Background Panel */}
        </div>
      </div>

      {/* Simple Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <button
          onClick={() => scrollToSection('about')}
          className="text-white/70 hover:text-white transition-colors duration-300"
          aria-label="Aşağı kaydır"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-sm font-medium">Devam Et</span>
            <svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </button>
      </div>
    </section>
  );
};

export default Hero; 