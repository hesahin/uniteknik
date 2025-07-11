'use client';

import { useEffect, useRef, useState } from 'react';
import { ReactElement } from 'react';

interface Feature {
  icon: ReactElement;
  title: string;
  description: string;
  stat: string;
}

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const aboutRef = useRef<HTMLElement>(null);

  const features: Feature[] = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      title: '15+ Yıl Deneyim',
      description: 'Sektörde uzun yıllara dayanan tecrübemiz ile güvenilir hizmet sunuyoruz.',
      stat: '15+'
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: 'Uzman Ekip',
      description: 'Sertifikalı ve deneyimli teknisyenlerimiz ile kaliteli hizmet garantisi.',
      stat: '25+'
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      title: 'Tamamlanan Projeler',
      description: 'Başarıyla tamamladığımız endüstriyel iklimlendirme projeleri.',
      stat: '500+'
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: 'Güvenlik & Kalite',
      description: 'Tüm işlerimizde güvenlik standartlarına uyum ve kalite garantisi.',
      stat: '100%'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={aboutRef} className="relative section-padding bg-white overflow-hidden">
      {/* Industrial Background */}
      <div className="absolute inset-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-tl from-white via-gray-50 to-blue-50"></div>
        
        {/* Factory/Building Pattern */}
        <div className="absolute inset-0 opacity-15">
          <svg className="w-full h-full" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="factory-grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                <rect width="60" height="60" fill="none"/>
                {/* Building structure */}
                <rect x="10" y="30" width="40" height="25" fill="none" stroke="#94a3b8" strokeWidth="0.8"/>
                <rect x="15" y="35" width="8" height="8" fill="#cbd5e1" opacity="0.6"/>
                <rect x="27" y="35" width="8" height="8" fill="#cbd5e1" opacity="0.6"/>
                <rect x="39" y="35" width="8" height="8" fill="#cbd5e1" opacity="0.6"/>
                <line x1="10" y1="30" x2="30" y2="20" stroke="#94a3b8" strokeWidth="0.8"/>
                <line x1="30" y1="20" x2="50" y2="30" stroke="#94a3b8" strokeWidth="0.8"/>
                {/* Industrial elements */}
                <circle cx="25" cy="15" r="1.5" fill="#64748b" opacity="0.7"/>
                <circle cx="35" cy="15" r="1.5" fill="#64748b" opacity="0.7"/>
              </pattern>
              <pattern id="engineering-lines" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
                <circle cx="20" cy="20" r="1" fill="#cbd5e1" opacity="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#engineering-lines)"/>
            <rect width="100%" height="100%" fill="url(#factory-grid)" opacity="0.6"/>
          </svg>
        </div>

        {/* Decorative industrial elements */}
        <div className="absolute top-10 right-10 w-28 h-28 border border-gray-300 rounded-lg rotate-6 opacity-25"></div>
        <div className="absolute bottom-16 left-8 w-20 h-20 border border-blue-200 rounded-full opacity-20"></div>
        <div className="absolute top-1/3 right-16 w-4 h-16 bg-gray-200 rounded-full opacity-30"></div>
        <div className="absolute bottom-1/3 left-1/4 w-16 h-4 bg-blue-100 rounded-full opacity-35"></div>
      </div>

      <div className="relative z-10 section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <h2 className="heading-secondary">Uniteknik Hakkında</h2>
            <div className="space-y-6 text-body">
              <p>
                <span className="font-semibold text-blue-600">15 yılı aşkın deneyimimizle</span>, 
                endüstriyel iklimlendirme sektöründe güvenilir ve kaliteli hizmet sunan bir firmayız. 
                Fabrikalar, üretim tesisleri ve endüstriyel komplekslerde iklimlendirme sistemlerinin 
                montajı, bakımı ve onarımı konusunda uzmanız.
              </p>
              <p>
                Müşteri memnuniyetini her şeyin üstünde tutarak, zamanında ve kaliteli hizmet sunmayı 
                ilke edindik. Sertifikalı teknisyenlerimiz ve modern ekipmanlarımızla, 
                projelerinizi baştan sona titizlikle yönetiyoruz.
              </p>
              <p>
                <span className="font-semibold text-gray-900">Vizyonumuz</span>, endüstriyel iklimlendirme 
                sektöründe Türkiye&apos;nin önde gelen firması olmak ve sürdürülebilir çözümlerle 
                müşterilerimizin iş verimliliğini artırmaktır.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-6 mt-8">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className={`transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                      {feature.icon}
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-blue-600 mb-1">{feature.stat}</div>
                      <h4 className="font-semibold text-gray-900 mb-1">{feature.title}</h4>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image/Visual */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="relative">
              {/* Real Industrial HVAC Facility */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
                <img 
                  src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=500&h=400&fit=crop&crop=center"
                  alt="Modern Fabrika Tesisi İçi"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20"></div>
                

                
                {/* Secondary Image Overlay */}
                <div className="absolute top-4 right-4 rounded-lg overflow-hidden shadow-lg border-2 border-white">
                  <img 
                    src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=120&h=80&fit=crop&crop=center"
                    alt="HVAC Equipment"
                    className="w-28 h-20 object-cover"
                  />
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -left-4 bg-white rounded-lg shadow-lg p-3 border border-green-200">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-700">15+ Yıl</span>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 bg-white rounded-lg shadow-lg p-3 border border-blue-200">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-700">500+ Proje</span>
                </div>
              </div>

              <div className="absolute top-1/2 -right-8 bg-white rounded-lg shadow-lg p-3 border border-orange-200">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-sm font-medium text-gray-700">7/24 Destek</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className={`text-center mt-20 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="bg-blue-600 text-white rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-4">Projeleriniz İçin Danışmanlık</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              15 yıllık deneyimimizle, size en uygun iklimlendirme çözümünü sunmak için buradayız. 
              Ücretsiz danışmanlık hizmeti alın.
            </p>
            <button className="btn bg-white text-blue-600 hover:bg-blue-50 font-semibold">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Ücretsiz Danışmanlık Al
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About; 