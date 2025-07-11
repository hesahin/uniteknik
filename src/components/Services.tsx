'use client';

import { useEffect, useRef, useState } from 'react';
import { ReactElement } from 'react';

interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: ReactElement;
}

const Services = () => {
  const [visibleServices, setVisibleServices] = useState<string[]>([]);
  const serviceRefs = useRef<(HTMLDivElement | null)[]>([]);

  const services: Service[] = [
    {
      id: 'montaj',
      title: 'Profesyonel Montaj',
      description: 'Uzman ekibimizle endüstriyel iklimlendirme sistemlerinin güvenli ve kaliteli montajı.',
      features: [
        'Proje Planlama',
        'Kaliteli Malzeme',
        'Uzman Ekip',
        'Garanti Belgesi',
        'Hızlı Kurulum'
      ],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    {
      id: 'bakim',
      title: 'Periyodik Bakım',
      description: 'Düzenli bakım programlarıyla sistemlerinizin verimli çalışmasını sağlıyoruz.',
      features: [
        'Periyodik Kontrol',
        'Filtre Değişimi',
        'Performans Testi',
        'Bakım Raporu',
        'Acil Destek'
      ],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      )
    },
    {
      id: 'onarim',
      title: 'Hızlı Onarım',
      description: 'Arıza durumunda hızlı müdahale ve profesyonel onarım hizmetleri.',
      features: [
        'Anında Müdahale',
        'Arıza Tespiti',
        'Yedek Parça',
        'Garanti',
        'Teknik Destek'
      ],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const serviceId = entry.target.getAttribute('data-service-id');
            if (serviceId) {
              setVisibleServices(prev => [...new Set([...prev, serviceId])]);
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    serviceRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="relative section-padding bg-section overflow-hidden">
      {/* Clean Background */}
      <div className="absolute inset-0">
        {/* Base background */}
        <div className="absolute inset-0 bg-gray-50"></div>
        
        {/* Simple Pattern Overlay */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="simple-grid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#3b82f6" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#simple-grid)"/>
          </svg>
        </div>
      </div>

      <div className="relative z-10 section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full border border-blue-200 mb-6">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-blue-700 font-medium text-sm">Hizmetlerimiz</span>
          </div>
          
          <h2 className="heading-secondary mb-4">
            Endüstriyel İklimlendirme
            <br />
            <span className="text-accent">Hizmetleri</span>
          </h2>
          
          <p className="text-body max-w-3xl mx-auto">
            Fabrika ve endüstriyel tesislerde profesyonel iklimlendirme çözümleri sunuyoruz.
            Montajdan bakıma, onarımdan danışmanlığa kadar tüm ihtiyaçlarınızı karşılıyoruz.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={service.id}
              ref={(el) => { serviceRefs.current[index] = el; }}
              data-service-id={service.id}
              className={`card transition-all duration-500 ${
                visibleServices.includes(service.id)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 text-blue-600 rounded-lg mb-6">
                {service.icon}
              </div>
              
              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
              
              {/* Description */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <div className="space-y-3">
                {service.features.map((feature, featureIndex) => (
                  <div 
                    key={featureIndex}
                    className="flex items-center gap-3"
                  >
                    <div className="flex-shrink-0 w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="bg-blue-600 text-white rounded-xl p-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ücretsiz Keşif ve Teklif
          </h3>
          
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Tesisinizdeki mevcut sistemi inceliyor, ihtiyaçlarınıza uygun çözümler öneriyoruz.
            Keşif ve teklif tamamen ücretsiz!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                  });
                }
              }}
              className="btn bg-white text-blue-600 hover:bg-blue-50 font-semibold"
            >
              Keşif Talebi
            </button>
            
            <a href="tel:+905321637795" className="btn bg-blue-700 text-white hover:bg-blue-800 font-semibold">
              Hemen Ara
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services; 