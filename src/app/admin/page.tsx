"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseAuth } from "@/lib/supabase";
import { 
  LogOut, Users, Calendar, TrendingUp, Filter, 
  Mail, Phone, BookOpen, Clock, CheckCircle, 
  XCircle, AlertCircle, UserCheck, Download, Search
} from "lucide-react";

type Preinscription = {
  id: string;
  created_at: string;
  statut: string;
  responsable_nom: string;
  responsable_email: string;
  responsable_telephone: string;
  parcours: string;
  besoins: string[];
  objectif_particulier: string;
  creneaux: string[];
  autre_contrainte: string;
  rgpd_accepte: boolean;
  eleves: {
    prenom: string;
    classe: string;
    specialite: string;
  };
};

const STATUTS = [
  { value: "en_attente", label: "En attente", color: "bg-yellow-100 text-yellow-800 border-yellow-300", icon: Clock },
  { value: "contacte", label: "Contacté", color: "bg-blue-100 text-blue-800 border-blue-300", icon: Mail },
  { value: "affecte", label: "Affecté", color: "bg-green-100 text-green-800 border-green-300", icon: CheckCircle },
  { value: "archive", label: "Archivé", color: "bg-gray-100 text-gray-800 border-gray-300", icon: XCircle },
];

const PARCOURS_LABELS: Record<string, string> = {
  confiance: "Maths Confiance",
  excellence: "Maths Excellence",
  conseil: "Conseil",
};

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [preinscriptions, setPreinscriptions] = useState<Preinscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtreClasse, setFiltreClasse] = useState("");
  const [filtreStatut, setFiltreStatut] = useState("");
  const [filtreParcours, setFiltreParcours] = useState("");
  const [recherche, setRecherche] = useState("");

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { session } } = await supabaseAuth.auth.getSession();
    if (!session) {
      router.push("/admin/login");
      return;
    }
    setUser(session.user);
    await loadPreinscriptions();
  };

  const loadPreinscriptions = async () => {
    setLoading(true);
    const { data, error } = await supabaseAuth
      .from("preinscriptions")
      .select(`
        *,
        eleves (prenom, classe, specialite)
      `)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Erreur chargement:", error);
    } else {
      setPreinscriptions(data || []);
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabaseAuth.auth.signOut();
    router.push("/admin/login");
  };

  const updateStatut = async (id: string, nouveauStatut: string) => {
    const { error } = await supabaseAuth
      .from("preinscriptions")
      .update({ statut: nouveauStatut })
      .eq("id", id);

    if (error) {
      alert("Erreur lors de la mise à jour");
    } else {
      await loadPreinscriptions();
    }
  };

  const preinscriptionsFiltrees = preinscriptions.filter((p) => {
    if (filtreClasse && p.eleves?.classe !== filtreClasse) return false;
    if (filtreStatut && p.statut !== filtreStatut) return false;
    if (filtreParcours && p.parcours !== filtreParcours) return false;
    if (recherche) {
      const searchLower = recherche.toLowerCase();
      const matchNom = p.responsable_nom.toLowerCase().includes(searchLower);
      const matchPrenom = p.eleves?.prenom?.toLowerCase().includes(searchLower);
      const matchEmail = p.responsable_email.toLowerCase().includes(searchLower);
      if (!matchNom && !matchPrenom && !matchEmail) return false;
    }
    return true;
  });

  const stats = {
    total: preinscriptions.length,
    enAttente: preinscriptions.filter(p => p.statut === "en_attente").length,
    contactes: preinscriptions.filter(p => p.statut === "contacte").length,
    affectes: preinscriptions.filter(p => p.statut === "affecte").length,
  };

  const exportCSV = () => {
    const headers = ["Date", "Prénom", "Classe", "Spécialité", "Parcours", "Responsable", "Email", "Téléphone", "Créneaux", "Besoins", "Statut"];
    const rows = preinscriptionsFiltrees.map(p => [
      new Date(p.created_at).toLocaleDateString("fr-FR"),
      p.eleves?.prenom || "",
      p.eleves?.classe || "",
      p.eleves?.specialite || "",
      PARCOURS_LABELS[p.parcours] || p.parcours,
      p.responsable_nom,
      p.responsable_email,
      p.responsable_telephone,
      p.creneaux?.join(", ") || "",
      p.besoins?.join(", ") || "",
      p.statut,
    ]);

    const csvContent = [headers, ...rows]
      .map(row => row.map(cell => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `preinscriptions_${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-brand-petrole-pale">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-brand-petrole font-display">Dashboard Admin</h1>
            <p className="text-sm text-brand-anthracite/70">Connecté en tant que {user.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 px-4 py-2 text-brand-anthracite hover:bg-gray-100 rounded-lg transition border border-gray-300"
          >
            <LogOut size={18} />
            <span>Déconnexion</span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard icon={Users} label="Total" value={stats.total} color="bg-brand-petrole" />
          <StatCard icon={Clock} label="En attente" value={stats.enAttente} color="bg-yellow-500" />
          <StatCard icon={Mail} label="Contactés" value={stats.contactes} color="bg-blue-500" />
          <StatCard icon={CheckCircle} label="Affectés" value={stats.affectes} color="bg-green-500" />
        </div>

        {/* Filtres et Recherche */}
        <div className="bg-white p-6 rounded-2xl shadow-sm mb-6">
          <div className="flex items-center space-x-2 mb-4">
            <Filter size={20} className="text-brand-petrole" />
            <h2 className="text-lg font-bold text-brand-petrole font-display">Filtres</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-anthracite/50" size={18} />
              <input
                type="text"
                placeholder="Rechercher..."
                value={recherche}
                onChange={(e) => setRecherche(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:border-brand-petrole focus:ring-2 focus:ring-brand-petrole/20 outline-none transition"
              />
            </div>

            <select
              value={filtreClasse}
              onChange={(e) => setFiltreClasse(e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-300 focus:border-brand-petrole outline-none bg-white"
            >
              <option value="">Toutes les classes</option>
              <option value="6e">6e</option>
              <option value="5e">5e</option>
              <option value="4e">4e</option>
              <option value="3e">3e</option>
              <option value="2de">2de</option>
              <option value="1re">1re générale</option>
              <option value="1re techno">1re technologique</option>
              <option value="Tle">Terminale générale</option>
              <option value="Tle techno">Terminale technologique</option>
            </select>

            <select
              value={filtreStatut}
              onChange={(e) => setFiltreStatut(e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-300 focus:border-brand-petrole outline-none bg-white"
            >
              <option value="">Tous les statuts</option>
              {STATUTS.map(s => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>

            <select
              value={filtreParcours}
              onChange={(e) => setFiltreParcours(e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-300 focus:border-brand-petrole outline-none bg-white"
            >
              <option value="">Tous les parcours</option>
              <option value="confiance">Maths Confiance</option>
              <option value="excellence">Maths Excellence</option>
              <option value="conseil">Conseil</option>
            </select>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold text-brand-petrole font-display">
            Préinscriptions ({preinscriptionsFiltrees.length})
          </h2>
          <button
            onClick={exportCSV}
            className="flex items-center space-x-2 px-4 py-2 bg-brand-petrole text-white rounded-lg hover:bg-brand-petrole/90 transition shadow-sm"
          >
            <Download size={18} />
            <span>Exporter CSV</span>
          </button>
        </div>

        {/* Liste des préinscriptions */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-12 text-center">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-petrole mx-auto"></div>
              <p className="mt-4 text-brand-anthracite/70">Chargement...</p>
            </div>
          ) : preinscriptionsFiltrees.length === 0 ? (
            <div className="p-12 text-center text-brand-anthracite/70">
              Aucune préinscription ne correspond aux filtres
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {preinscriptionsFiltrees.map((p) => (
                <PreinscriptionCard
                  key={p.id}
                  preinscription={p}
                  onUpdateStatut={updateStatut}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: any) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center mb-3`}>
        <Icon className="text-white" size={22} />
      </div>
      <div className="text-3xl font-bold text-brand-petrole font-display">{value}</div>
      <div className="text-sm text-brand-anthracite/70">{label}</div>
    </div>
  );
}

function PreinscriptionCard({ preinscription: p, onUpdateStatut }: any) {
  const statutActuel = STATUTS.find(s => s.value === p.statut) || STATUTS[0];
  const StatutIcon = statutActuel.icon;

  return (
    <div className="p-6 hover:bg-gray-50 transition">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        {/* Infos élève */}
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-3">
            <h3 className="text-lg font-bold text-brand-petrole font-display">
              {p.eleves?.prenom || "Prénom inconnu"}
            </h3>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1 border ${statutActuel.color}`}>
              <StatutIcon size={12} />
              <span>{statutActuel.label}</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div className="flex items-center space-x-2 text-brand-anthracite/80">
              <BookOpen size={14} className="text-brand-orange" />
              <span><strong>Classe :</strong> {p.eleves?.classe} {p.eleves?.specialite && `- ${p.eleves.specialite}`}</span>
            </div>
            <div className="flex items-center space-x-2 text-brand-anthracite/80">
              <TrendingUp size={14} className="text-brand-orange" />
              <span><strong>Parcours :</strong> {PARCOURS_LABELS[p.parcours] || p.parcours}</span>
            </div>
            <div className="flex items-center space-x-2 text-brand-anthracite/80">
              <UserCheck size={14} className="text-brand-orange" />
              <span><strong>Responsable :</strong> {p.responsable_nom}</span>
            </div>
            <div className="flex items-center space-x-2 text-brand-anthracite/80">
              <Mail size={14} className="text-brand-orange" />
              <a href={`mailto:${p.responsable_email}`} className="text-brand-petrole hover:underline">
                {p.responsable_email}
              </a>
            </div>
            <div className="flex items-center space-x-2 text-brand-anthracite/80">
              <Phone size={14} className="text-brand-orange" />
              <a href={`tel:${p.responsable_telephone}`} className="text-brand-petrole hover:underline">
                {p.responsable_telephone}
              </a>
            </div>
            <div className="flex items-center space-x-2 text-brand-anthracite/80">
              <Calendar size={14} className="text-brand-orange" />
              <span><strong>Créneaux :</strong> {p.creneaux?.join(", ")}</span>
            </div>
          </div>

          {p.besoins?.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {p.besoins.map((b: string) => (
                <span key={b} className="px-2 py-1 bg-brand-petrole-pale text-brand-petrole text-xs rounded-full border border-brand-petrole/20">
                  {b}
                </span>
              ))}
            </div>
          )}

          {p.objectif_particulier && (
            <p className="mt-3 text-sm text-brand-anthracite/70 italic">
              🎯 {p.objectif_particulier}
            </p>
          )}

          {p.autre_contrainte && (
            <p className="mt-2 text-xs text-brand-anthracite/50">
              ⚠️ {p.autre_contrainte}
            </p>
          )}

          <p className="mt-3 text-xs text-brand-anthracite/40">
            Reçu le {new Date(p.created_at).toLocaleDateString("fr-FR", { 
              day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" 
            })}
          </p>
        </div>

        {/* Changement de statut */}
        <div className="flex-shrink-0">
          <select
            value={p.statut}
            onChange={(e) => onUpdateStatut(p.id, e.target.value)}
            className="px-3 py-2 rounded-lg border border-gray-300 text-sm font-medium focus:border-brand-petrole outline-none bg-white"
          >
            {STATUTS.map(s => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}