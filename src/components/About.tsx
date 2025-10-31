import { MapPin, Clock, Award, Wrench } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: MapPin,
      title: 'Servicio a domicilio',
      description: 'Nos desplazamos a tu ubicación en CABA y alrededores'
    },
    {
      icon: Clock,
      title: 'Atención rápida',
      description: 'Respuesta inmediata y servicio eficiente'
    },
    {
      icon: Award,
      title: 'Experiencia certificada',
      description: 'Años de experiencia en mecánica de motos'
    },
    {
      icon: Wrench,
      title: 'Trabajo garantizado',
      description: 'Calidad profesional en cada servicio'
    }
  ];

  return (
    <section id="nosotros" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            ¿Por qué elegirnos?
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Brindamos servicio técnico profesional con la comodidad de atención a domicilio
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="text-center p-6 rounded-xl bg-slate-50 hover:bg-orange-50 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500 text-white rounded-full mb-4">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 sm:p-12 text-white shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1">
              <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                Zona de cobertura
              </h3>
              <p className="text-slate-300 text-lg">
                Capital Federal (CABA) - Buenos Aires, Argentina y zonas aledañas
              </p>
            </div>
            <div className="flex-shrink-0">
              <div className="bg-orange-500 p-6 rounded-full">
                <MapPin className="w-12 h-12" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
