import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-brand-blue to-brand-blue-light text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Texte */}
          <div className="animate-slide-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Des maths pour<br />
              <span className="text-brand-gold">chaque ambition</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Comprendre. Progresser. Se dépasser.
            </p>
            <p className="text-lg mb-8 text-blue-50">
              Des cours collectifs de mathématiques en petits groupes, 
              pour tous les niveaux, qui associent un vrai enseignement, 
              un accompagnement adapté et un suivi individuel.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/preinscription" className="btn-secondary inline-flex items-center justify-center group">
                Je préinscris mon enfant
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/accompagnements" className="btn-outline inline-flex items-center justify-center border-white text-white hover:bg-white hover:text-brand-blue">
                Découvrir nos parcours
              </Link>
            </div>
          </div>

          {/* Image placeholder */}
          <div className="hidden md:block animate-fade-in">
            <div className="relative aspect-square bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="text-8xl mb-4">📐</div>
                <p className="text-xl font-semibold">Vos photos ici</p>
                <p className="text-sm text-blue-100 mt-2">
                  Remplacez par une photo d'ambiance<br />
                  (dossier /public/photos/)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/20">
          <div className="text-center">
            <div className="text-4xl font-bold text-brand-gold mb-2">4-6</div>
            <div className="text-blue-100">élèves par groupe</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-brand-gold mb-2">2h</div>
            <div className="text-blue-100">par séance</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-brand-gold mb-2">160€</div>
            <div className="text-blue-100">le cycle de 4 séances</div>
          </div>
        </div>
      </div>
    </section>
  );
}