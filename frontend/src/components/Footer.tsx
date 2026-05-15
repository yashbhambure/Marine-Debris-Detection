import { Waves, Globe, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full mt-auto py-8 z-10 border-t border-white/10 bg-deepOcean/50 backdrop-blur-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Waves className="text-cyan w-6 h-6" />
              <span className="font-bold text-lg tracking-tight">DeepOcean<span className="text-cyan">AI</span></span>
            </Link>
            <p className="text-gray-400 text-sm max-w-xs">
              Empowering environmental conservation with cutting-edge Deep Learning and Computer Vision to detect and map marine debris.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/predict" className="hover:text-cyan transition-colors">Debris Detection</Link></li>
              <li><Link to="/analytics" className="hover:text-cyan transition-colors">Analytics Dashboard</Link></li>
              <li><Link to="/about" className="hover:text-cyan transition-colors">Model Architecture</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-white">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="p-2 glass-card hover:bg-white/20 transition-colors text-gray-300 hover:text-white">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 glass-card hover:bg-white/20 transition-colors text-gray-300 hover:text-white">
                <Mail className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 glass-card hover:bg-white/20 transition-colors text-gray-300 hover:text-white">
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Marine Debris Detection System. Built with React & Flask.</p>
        </div>
      </div>
    </footer>
  );
}
