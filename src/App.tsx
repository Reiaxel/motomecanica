import { Wrench, Phone } from 'lucide-react';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div id="inicio">
        <Hero />
      </div>
      <About />
      <Services />
      <Contact />

      <footer className="bg-slate-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center items-center gap-2 mb-4">
            <Wrench className="w-6 h-6" />
            <span className="text-xl font-bold">MotoMecánico Pro</span>
          </div>
          <p className="text-slate-400">Servicio profesional a domicilio en CABA y alrededores</p>
          <p className="text-slate-500 text-sm mt-4">© 2024 Todos los derechos reservados</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
