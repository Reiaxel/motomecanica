import { CheckCircle } from 'lucide-react';

export default function Services() {
  const services110 = [
    { name: 'Regular válvulas', price: '20.000' },
    { name: 'Cambio de aceite', price: '15.000' },
    { name: 'Cambio kit de arrastre', price: '35.000' },
    { name: 'Ajuste de cadena', price: '15.000' },
    { name: 'Mantenimiento de frenos', price: '25.000' },
    { name: 'Limpieza de carburador', price: '20.000' },
    { name: 'Mantenimiento general', price: '70.000' },
    { name: 'Cambio de bujía', price: '10.000' },
    { name: 'Cambio de rulemán', price: '20.000 por rueda' },
    { name: 'Cambio de disco de embrague', price: '45.000' }
  ];

  const services150200 = [
    { name: 'Regular válvulas', price: '25.000' },
    { name: 'Cambio de aceite', price: '20.000' },
    { name: 'Cambio kit de arrastre', price: '35.000' },
    { name: 'Ajuste de cadena', price: '15.000' },
    { name: 'Mantenimiento de frenos', price: '30.000' },
    { name: 'Limpieza de carburador', price: '25.000' },
    { name: 'Servicio completo', price: '90.000' },
    { name: 'Cambio de bujía', price: '10.000' },
    { name: 'Cambio de rulemán', price: '20.000 por rueda' },
    { name: 'Cambio de disco de embrague', price: '45.000' }
  ];

  return (
    <section id="servicios" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Listado de Precios
          </h2>
          <p className="text-xl text-slate-600">
            Servicios profesionales con precios transparentes
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-6 text-white">
              <h3 className="text-2xl font-bold mb-2">Moto 110cc</h3>
              <p className="text-orange-100">Precios para cilindrada 110</p>
            </div>
            <div className="p-6">
              <ul className="space-y-4">
                {services110.map((service, index) => (
                  <li key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                    <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <span className="text-slate-900 font-medium">{service.name}</span>
                    </div>
                    <span className="text-orange-600 font-bold whitespace-nowrap">${service.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="bg-gradient-to-r from-slate-700 to-slate-900 p-6 text-white">
              <h3 className="text-2xl font-bold mb-2">Moto 150/200cc</h3>
              <p className="text-slate-300">Precios para cilindrada 150 y 200</p>
            </div>
            <div className="p-6">
              <ul className="space-y-4">
                {services150200.map((service, index) => (
                  <li key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                    <CheckCircle className="w-5 h-5 text-slate-700 flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <span className="text-slate-900 font-medium">{service.name}</span>
                    </div>
                    <span className="text-slate-900 font-bold whitespace-nowrap">${service.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-orange-50 border-2 border-orange-200 rounded-xl p-6 text-center">
          <p className="text-slate-700 text-lg">
            <span className="font-semibold text-orange-700">Nota:</span> Los precios son indicativos y pueden variar según el estado de la moto. Contactanos para un presupuesto personalizado.
          </p>
        </div>
      </div>
    </section>
  );
}
