import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-20 bg-brand-petrole">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-display">
          Échangeons sur les besoins<br />de votre enfant
        </h2>
        <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
          La préinscription est gratuite et sans engagement. Elle nous permet 
          de former des groupes compatibles et de vous proposer un créneau adapté.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/preinscription"
            className="btn-primary inline-flex items-center justify-center group"
          >
            Trouver un groupe
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/contact"
            className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-brand-petrole transition-all duration-300 inline-flex items-center justify-center"
          >
            Nous contacter
          </Link>
        </div>
        <p className="text-sm text-white/70 mt-8">
          Groupe ouvert dès 4 inscriptions compatibles
        </p>
      </div>
    </section>
  );
}