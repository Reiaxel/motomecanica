import { Phone, MessageCircle, MapPin } from 'lucide-react';

export default function Contact() {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/5491139092012', '_blank');
  };

  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            ¿Tenés alguna consulta?
          </h2>
          <p className="text-xl text-slate-600">
            Contactanos por WhatsApp para presupuestos y consultas
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-2xl p-8 sm:p-12 text-white transform hover:scale-105 transition-transform duration-300">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white text-green-500 rounded-full mb-6">
                <MessageCircle className="w-10 h-10" />
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                Escribinos por WhatsApp
              </h3>

              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 mb-6 inline-block">
                <p className="text-2xl font-mono font-bold">+54 9 11 3909-2012</p>
              </div>

              <p className="text-green-100 mb-8 text-lg">
                Respondemos todas tus consultas y te brindamos un presupuesto sin compromiso
              </p>

              <button
                onClick={handleWhatsAppClick}
                className="bg-white text-green-600 hover:bg-green-50 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-3 mx-auto"
              >
                <Phone className="w-6 h-6" />
                Abrir WhatsApp
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-50 rounded-lg p-6 text-center">
              <MapPin className="w-8 h-8 text-orange-500 mx-auto mb-3" />
              <h4 className="font-semibold text-slate-900 mb-1">Zona de servicio</h4>
              <p className="text-slate-600">CABA y alrededores</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-6 text-center">
              <Phone className="w-8 h-8 text-orange-500 mx-auto mb-3" />
              <h4 className="font-semibold text-slate-900 mb-1">Disponibilidad</h4>
              <p className="text-slate-600">Consultar horarios</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
