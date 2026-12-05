import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-brand-ink text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo & Description */}
		  <p className="text-white/70 mb-4 max-w-md">
  Des cours de mathématiques en petits groupes, du collège au lycée, 
  avec un accompagnement adapté et un suivi individuel.
</p>
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-brand-gold rounded-lg flex items-center justify-center">
                <span className="text-brand-ink font-bold text-xl">É</span>
              </div>
              <div>
                <div className="font-serif font-bold text-xl">Élan au Carré</div>
                <div className="text-sm text-gray-400">Mathématiques · Strasbourg</div>
              </div>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Des cours de mathématiques en petits groupes, pour tous les niveaux, 
              avec un accompagnement adapté et un suivi individuel.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold mb-4 text-brand-gold">Navigation</h3>
            <ul className="space-y-2">
              <li><Link href="/accompagnements" className="text-gray-300 hover:text-white transition-colors">Accompagnements</Link></li>
              <li><Link href="/fonctionnement-tarifs" className="text-gray-300 hover:text-white transition-colors">Tarifs</Link></li>
              <li><Link href="/association" className="text-gray-300 hover:text-white transition-colors">L'association</Link></li>
              <li><Link href="/preinscription" className="text-gray-300 hover:text-white transition-colors">Préinscription</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-brand-gold">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <Mail size={18} className="text-brand-gold mt-0.5" />
                <span className="text-gray-300">contact@elanaucarre.fr</span>
              </li>
              <li className="flex items-start space-x-2">
                <Phone size={18} className="text-brand-gold mt-0.5" />
                <span className="text-gray-300">06 XX XX XX XX</span>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin size={18} className="text-brand-gold mt-0.5" />
                <span className="text-gray-300">Centre-ville de Strasbourg</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2026 Élan au Carré. Tous droits réservés.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/contact#mentions" className="text-gray-400 hover:text-white text-sm transition-colors">
              Mentions légales
            </Link>
            <Link href="/contact#rgpd" className="text-gray-400 hover:text-white text-sm transition-colors">
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}