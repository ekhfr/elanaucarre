import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-brand-blue to-brand-blue-light">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Échangeons sur les besoins<br />de votre enfant
        </h2>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          La préinscription est gratuite et sans engagement. Elle nous permet 
          de former des groupes compatibles et de vous proposer un créneau adapté.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/preinscription"
            className="btn-secondary inline-flex items-center justify-center group"
          >
            Préinscrire mon enfant
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/contact"
            className="btn-outline inline-flex items-center justify-center border-white text-white hover:bg-white hover:text-brand-blue"
          >
            Nous contacter
          </Link>
        </div>
        <p className="text-sm text-blue-100 mt-8">
          Groupe ouvert dès 4 inscriptions compatibles
        </p>
      </div>
    </section>
  );
}