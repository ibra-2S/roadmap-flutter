import { useState } from "react";

const phases = [
  {
    num: "01", title: "Cadrage & Architecture", period: "Semaines 1–2",
    color: "#2E7D32", light: "#E8F5E9", accent: "#4CAF50", icon: "🏗️",
    tasks: [
      { icon: "🎨", name: "Design & Wireframes", desc: "Figma — 4 interfaces : Propriétaire, Agent, Locataire, Admin", tag: "Design" },
      { icon: "🗄️", name: "Architecture Firebase", desc: "Collections : users, biens, annonces, demandes, messages, avis", tag: "Backend" },
      { icon: "🔐", name: "Modèle des 4 rôles", desc: "OWNER / AGENT / TENANT / ADMIN — Firestore Security Rules", tag: "Sécurité" },
      { icon: "📁", name: "Setup Flutter", desc: "Structure features/, core/, shared/ + dépendances Firebase", tag: "Setup" },
      { icon: "🌐", name: "Environnements", desc: "Dev / Staging / Prod — Firebase projects distincts", tag: "DevOps" },
    ],
    deliverable: "Wireframes 4 interfaces + Firebase configuré + projet Flutter prêt",
    risk: "faible",
  },
  {
    num: "02", title: "Authentification & Profils", period: "Semaines 3–4",
    color: "#1565C0", light: "#E3F2FD", accent: "#42A5F5", icon: "🔑",
    tasks: [
      { icon: "🔑", name: "Auth multi-rôles", desc: "Inscription avec sélection du rôle à l'onboarding", tag: "Auth" },
      { icon: "🏠", name: "Profil Propriétaire/Agent", desc: "Nom, photo, biens associés, statistiques", tag: "UI" },
      { icon: "🔍", name: "Profil Locataire", desc: "Photo, pièce d'identité, justificatif de revenus", tag: "UI" },
      { icon: "🛡️", name: "Interface Admin", desc: "Dashboard Flutter — gestion utilisateurs et signalements", tag: "Admin" },
      { icon: "🔒", name: "Guards navigation", desc: "Routage automatique selon rôle après connexion", tag: "Routing" },
    ],
    deliverable: "4 flux d'auth fonctionnels + profils complets + routage par rôle",
    risk: "moyen",
  },
  {
    num: "03", title: "Biens, Annonces & Recherche", period: "Semaines 5–7",
    color: "#6A1B9A", light: "#F3E5F5", accent: "#AB47BC", icon: "🏠",
    tasks: [
      { icon: "🏠", name: "CRUD des biens", desc: "Ajout / édition / suppression — photos Firebase Storage", tag: "Core" },
      { icon: "📋", name: "Publication d'annonces", desc: "Titre, description, prix, localisation, disponibilité", tag: "Core" },
      { icon: "🔍", name: "Moteur de recherche locataire", desc: "Filtres : ville, prix, surface, type — résultats temps réel", tag: "Recherche" },
      { icon: "🗺️", name: "Carte interactive", desc: "google_maps_flutter — visualisation géographique des biens", tag: "Maps" },
      { icon: "⭐", name: "Favoris locataire", desc: "Sauvegarde Firestore + liste dédiée dans l'interface", tag: "UX" },
    ],
    deliverable: "Propriétaire/Agent publie — Locataire recherche, filtre et sauvegarde",
    risk: "moyen",
  },
  {
    num: "04", title: "Interactions & Fonctions Avancées", period: "Semaines 8–10",
    color: "#E65100", light: "#FFF3E0", accent: "#FF7043", icon: "⚡",
    tasks: [
      { icon: "💬", name: "Chat temps réel", desc: "Messagerie Firestore entre locataire et propriétaire/agent", tag: "Chat" },
      { icon: "📅", name: "Demande de visite", desc: "Locataire propose créneau — propriétaire accepte/refuse", tag: "Planning" },
      { icon: "📊", name: "Statut des demandes", desc: "Locataire suit : en attente / acceptée / refusée en temps réel", tag: "UX" },
      { icon: "🔔", name: "Notifications push FCM", desc: "Nouveau message, statut visite, nouvelle annonce correspondante", tag: "Notifs" },
      { icon: "🚨", name: "Alertes logements", desc: "Locataire configure critères — alerte à chaque nouvelle annonce", tag: "Alertes" },
      { icon: "⭐", name: "Notes & avis", desc: "Locataire note un logement après visite — affiché sur l'annonce", tag: "Social" },
    ],
    deliverable: "MVP complet — toutes les interactions entre les 4 rôles fonctionnelles",
    risk: "élevé",
  },
  {
    num: "05", title: "Tests, Polish & Lancement", period: "Semaines 11–12",
    color: "#37474F", light: "#ECEFF1", accent: "#78909C", icon: "🚀",
    tasks: [
      { icon: "🧪", name: "Tests utilisateurs", desc: "2 propriétaires, 1 agent, 3 locataires — formulaire feedback", tag: "Tests" },
      { icon: "🐛", name: "Correction des bugs", desc: "Prioriser les blocages remontés par les testeurs", tag: "QA" },
      { icon: "✨", name: "Polish UI/UX", desc: "Animations, transitions, états vides, gestion d'erreurs", tag: "Design" },
      { icon: "🚀", name: "Publication stores", desc: "Google Play en priorité — Apple Store ensuite", tag: "Deploy" },
      { icon: "📈", name: "Analytics Firebase", desc: "Tracking : inscription, recherche, contact, visite, conversion", tag: "Data" },
    ],
    deliverable: "App publiée + premiers utilisateurs des 4 rôles actifs",
    risk: "faible",
  },
];

const roles = [
  {
    icon: "🏠", label: "Propriétaire", color: "#2E7D32", bg: "#E8F5E9",
    features: ["Publier & gérer ses biens", "Photos, prix, description", "Chat avec locataires", "Gérer demandes de visite", "Statistiques (vues, contacts)", "Gestion des contrats"],
  },
  {
    icon: "🤝", label: "Agent", color: "#1565C0", bg: "#E3F2FD",
    features: ["Toutes fonctions propriétaire", "Gérer biens pour d'autres", "Profil 'Agent immobilier'", "Portefeuille multi-clients", "Identifié comme mandataire", "Tableau de bord dédié"],
  },
  {
    icon: "🔍", label: "Locataire", color: "#00695C", bg: "#E0F2F1",
    features: ["Rechercher & filtrer logements", "Voir sur carte interactive", "Sauvegarder des favoris", "Demander une visite", "Chat avec propriétaire", "Historique des demandes", "Alertes nouveaux logements", "Profil + justificatifs", "Noter après visite"],
  },
  {
    icon: "🛡️", label: "Admin", color: "#6A1B9A", bg: "#F3E5F5",
    features: ["Dashboard complet", "Gestion utilisateurs", "Modération annonces", "Traitement signalements", "Analytics globaux", "Paramètres application"],
  },
];

const stack = [
  { layer: "UI", tech: "Flutter 3.x", pkg: "—", color: "#42A5F5" },
  { layer: "Auth", tech: "Firebase Auth", pkg: "firebase_auth", color: "#EF5350" },
  { layer: "Base de données", tech: "Firestore", pkg: "cloud_firestore", color: "#FF7043" },
  { layer: "Stockage", tech: "Firebase Storage", pkg: "firebase_storage", color: "#FFCA28" },
  { layer: "Notifications", tech: "FCM", pkg: "firebase_messaging", color: "#66BB6A" },
  { layer: "Carte", tech: "Google Maps", pkg: "google_maps_flutter", color: "#42A5F5" },
  { layer: "State", tech: "Riverpod", pkg: "flutter_riverpod", color: "#AB47BC" },
  { layer: "Navigation", tech: "GoRouter", pkg: "go_router", color: "#26C6DA" },
  { layer: "Analytics", tech: "Firebase Analytics", pkg: "firebase_analytics", color: "#78909C" },
];

const riskColor = { faible: "#2E7D32", moyen: "#E65100", élevé: "#C62828" };
const riskBg = { faible: "#E8F5E9", moyen: "#FFF3E0", élevé: "#FFEBEE" };

export default function Roadmap() {
  const [activePhase, setActivePhase] = useState(null);
  const [activeTab, setActiveTab] = useState("roadmap");
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});

  const toggleTask = (pi: number, ti: number) => {
    const key = `${pi}-${ti}`;
    setCompletedTasks(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const totalTasks = phases.reduce((a, p) => a + p.tasks.length, 0);
  const doneTasks = Object.values(completedTasks).filter(Boolean).length;
  const progress = Math.round((doneTasks / totalTasks) * 100);
  const ganttRanges = [[0,2],[2,4],[4,7],[7,10],[10,12]];

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#F0F4F8", minHeight: "100vh" }}>
      {/* HEADER */}
      <div style={{ background: "linear-gradient(135deg, #1A237E 0%, #283593 60%, #1565C0 100%)", padding: "28px 28px 20px", color: "white" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
            <span style={{ fontSize: 30 }}>🏠</span>
            <div>
              <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>App Gestion de Logement</h1>
              <p style={{ margin: 0, fontSize: 12, color: "#90CAF9", marginTop: 2 }}>
                Flutter · Firebase · 3 mois · Solo · MVP · <b style={{ color: "#80DEEA" }}>4 rôles utilisateurs</b>
              </p>
            </div>
          </div>
          <div style={{ marginTop: 16, background: "rgba(255,255,255,0.15)", borderRadius: 999, height: 8, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg, #42A5F5, #80DEEA)", borderRadius: 999, transition: "width 0.4s" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 5, fontSize: 11, color: "#90CAF9" }}>
            <span>Progression globale</span>
            <span><b style={{ color: "white" }}>{doneTasks}/{totalTasks}</b> tâches · <b style={{ color: "white" }}>{progress}%</b></span>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
            {[["roadmap","📋 Feuille de route"],["roles","👥 4 Rôles"],["stack","🛠️ Stack"],["tips","💡 Conseils"]].map(([id, label]) => (
              <button key={id} onClick={() => setActiveTab(id)}
                style={{ padding: "7px 16px", borderRadius: 999, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600,
                  background: activeTab === id ? "white" : "rgba(255,255,255,0.15)",
                  color: activeTab === id ? "#1A237E" : "white", transition: "all 0.2s" }}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "20px 28px" }}>

        {/* ROADMAP */}
        {activeTab === "roadmap" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "210px 1fr", gap: 0, marginBottom: 10 }}>
              <div />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 2 }}>
                {Array.from({ length: 12 }, (_, i) => (
                  <div key={i} style={{ textAlign: "center", fontSize: 10, color: "#78909C", fontWeight: 600, padding: "4px 0", background: "white", borderRadius: 4 }}>S{i+1}</div>
                ))}
              </div>
            </div>
            {phases.map((phase, pi) => {
              const isOpen = activePhase === pi;
              const phaseDone = phase.tasks.filter((_, ti) => completedTasks[`${pi}-${ti}`]).length;
              const [start, end] = ganttRanges[pi];
              return (
                <div key={pi} style={{ marginBottom: 10 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "210px 1fr", gap: 0, alignItems: "stretch" }}>
                    <div onClick={() => setActivePhase(isOpen ? null : pi)}
                      style={{ background: "white", borderRadius: "10px 0 0 10px", padding: "10px 12px", cursor: "pointer",
                        borderLeft: `4px solid ${phase.color}`, display: "flex", alignItems: "center", gap: 8,
                        boxShadow: isOpen ? `0 0 0 2px ${phase.accent}` : "0 1px 4px rgba(0,0,0,0.08)", transition: "all 0.2s" }}>
                      <span style={{ fontSize: 20 }}>{phase.icon}</span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 10, fontWeight: 800, color: phase.color, letterSpacing: 0.5 }}>PHASE {phase.num}</div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: "#263238", lineHeight: 1.2 }}>{phase.title}</div>
                        <div style={{ fontSize: 10, color: "#78909C", marginTop: 1 }}>{phase.period}</div>
                      </div>
                      <span style={{ fontSize: 12 }}>{phaseDone === phase.tasks.length ? "✅" : isOpen ? "▲" : "▼"}</span>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 2, background: "white",
                      borderRadius: "0 10px 10px 0", padding: "0 6px", alignItems: "center",
                      boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
                      {Array.from({ length: 12 }, (_, i) => (
                        <div key={i} style={{ height: 30, borderRadius: 6,
                          background: i >= start && i < end ? `linear-gradient(135deg, ${phase.color}, ${phase.accent})` : "#F5F7FA",
                          display: "flex", alignItems: "center", justifyContent: "center" }}>
                          {i === start && <span style={{ fontSize: 9, color: "white", fontWeight: 700 }}>{phaseDone}/{phase.tasks.length}</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                  {isOpen && (
                    <div style={{ background: phase.light, borderRadius: "0 0 10px 10px", padding: "12px 14px",
                      border: `1px solid ${phase.accent}33`, borderTop: "none" }}>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 8 }}>
                        {phase.tasks.map((task, ti) => {
                          const done = completedTasks[`${pi}-${ti}`];
                          return (
                            <div key={ti} onClick={() => toggleTask(pi, ti)}
                              style={{ background: "white", borderRadius: 10, padding: "10px 12px", cursor: "pointer",
                                border: done ? `2px solid ${phase.color}` : "2px solid transparent",
                                transition: "all 0.2s", boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}>
                              <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                                <span style={{ fontSize: 18 }}>{task.icon}</span>
                                <div style={{ flex: 1 }}>
                                  <div style={{ display: "flex", justifyContent: "space-between", gap: 4, alignItems: "center" }}>
                                    <span style={{ fontSize: 11, fontWeight: 700, color: done ? phase.color : "#263238",
                                      textDecoration: done ? "line-through" : "none" }}>{task.name}</span>
                                    <span style={{ fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 999,
                                      background: phase.light, color: phase.color, flexShrink: 0 }}>{task.tag}</span>
                                  </div>
                                  <p style={{ margin: "3px 0 0", fontSize: 10, color: "#546E7A", lineHeight: 1.4 }}>{task.desc}</p>
                                </div>
                                <span style={{ fontSize: 14 }}>{done ? "✅" : "⬜"}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <div style={{ marginTop: 10, padding: "8px 12px", background: "white", borderRadius: 8,
                        borderLeft: `4px solid ${phase.color}`, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span>🎯</span>
                          <div>
                            <div style={{ fontSize: 9, fontWeight: 700, color: "#78909C", marginBottom: 1 }}>LIVRABLE</div>
                            <div style={{ fontSize: 11, fontWeight: 600, color: phase.color }}>{phase.deliverable}</div>
                          </div>
                        </div>
                        <div style={{ padding: "3px 10px", borderRadius: 999, fontSize: 10, fontWeight: 700, flexShrink: 0,
                          background: riskBg[phase.risk], color: riskColor[phase.risk] }}>Risque {phase.risk}</div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* ROLES */}
        {activeTab === "roles" && (
          <div>
            <h2 style={{ fontSize: 17, fontWeight: 800, color: "#1A237E", marginTop: 0, marginBottom: 16 }}>👥 Les 4 rôles utilisateurs</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14 }}>
              {roles.map((r, i) => (
                <div key={i} style={{ background: "white", borderRadius: 14, overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,0.08)", borderTop: `4px solid ${r.color}` }}>
                  <div style={{ background: r.bg, padding: "14px 16px", display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 28 }}>{r.icon}</span>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 800, color: r.color }}>{r.label}</div>
                      <div style={{ fontSize: 10, color: "#78909C" }}>{r.features.length} fonctionnalités</div>
                    </div>
                  </div>
                  <div style={{ padding: "10px 14px" }}>
                    {r.features.map((f, fi) => (
                      <div key={fi} style={{ fontSize: 12, color: "#546E7A", padding: "5px 0",
                        borderBottom: fi < r.features.length - 1 ? "1px solid #F0F4F8" : "none", display: "flex", gap: 6, alignItems: "center" }}>
                        <span style={{ color: r.color, fontSize: 10 }}>▸</span> {f}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20, background: "linear-gradient(135deg, #E0F2F1, #B2DFDB)", borderRadius: 14,
              padding: "16px 20px", borderLeft: "5px solid #00695C" }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: "#00695C", marginBottom: 10 }}>🔍 Parcours type du Locataire</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {["1. Inscription","2. Compléter profil","3. Rechercher logement","4. Filtrer résultats","5. Voir sur carte","6. Sauvegarder favoris","7. Contacter propriétaire","8. Demander visite","9. Suivre statut","10. Laisser un avis"].map((step, i) => (
                  <div key={i} style={{ background: "white", borderRadius: 8, padding: "5px 12px",
                    fontSize: 11, fontWeight: 600, color: "#00695C", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>{step}</div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STACK */}
        {activeTab === "stack" && (
          <div>
            <h2 style={{ fontSize: 17, fontWeight: 800, color: "#1A237E", marginTop: 0, marginBottom: 16 }}>🛠️ Stack technique recommandée</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
              {stack.map((s, i) => (
                <div key={i} style={{ background: "white", borderRadius: 12, padding: "14px 16px", borderTop: `4px solid ${s.color}`, boxShadow: "0 2px 8px rgba(0,0,0,0.07)" }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "#78909C", letterSpacing: 1, marginBottom: 4 }}>{s.layer.toUpperCase()}</div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: "#263238", marginBottom: 6 }}>{s.tech}</div>
                  <div style={{ fontSize: 11, background: "#F5F7FA", borderRadius: 6, padding: "3px 8px", color: "#546E7A", fontFamily: "monospace", display: "inline-block" }}>{s.pkg}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TIPS */}
        {activeTab === "tips" && (
          <div>
            <h2 style={{ fontSize: 17, fontWeight: 800, color: "#1A237E", marginTop: 0, marginBottom: 14 }}>💡 Conseils pour réussir en solo</h2>
            <div style={{ display: "grid", gap: 10 }}>
              {[
                { icon: "🎯", title: "Commence par l'auth et les 4 rôles", color: "#1565C0", desc: "C'est la fondation de toute l'app. Un bug de rôle en prod peut être catastrophique. Prends le temps de bien configurer les Security Rules." },
                { icon: "🔍", title: "Le locataire est ton utilisateur principal", color: "#00695C", desc: "C'est lui qui attire les propriétaires. Soigne particulièrement son expérience de recherche et de filtrage — c'est le cœur de la valeur de ton app." },
                { icon: "🔄", title: "Itère vite, ship souvent", color: "#2E7D32", desc: "Mets en ligne une version toutes les 2 semaines. Même imparfaite. La vraie utilisation enseigne plus que la théorie." },
                { icon: "📐", title: "Ne sur-engineer pas le MVP", color: "#E65100", desc: "Résiste à la tentation d'ajouter des features. Fais les essentielles très bien. Tu pourras toujours ajouter après le lancement." },
                { icon: "👥", title: "Teste avec de vrais utilisateurs dès la semaine 6", color: "#6A1B9A", desc: "Trouve 2 propriétaires et 3 locataires dans ton entourage. Leurs retours valent de l'or — documente chaque friction." },
                { icon: "📅", title: "Protège tes sprints", color: "#37474F", desc: "En solo, il est facile de dériver. Réserve 2h chaque vendredi pour faire le bilan de la semaine et planifier la suivante." },
              ].map((tip, i) => (
                <div key={i} style={{ background: "white", borderRadius: 12, padding: "14px 18px",
                  borderLeft: `4px solid ${tip.color}`, boxShadow: "0 1px 6px rgba(0,0,0,0.07)",
                  display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <span style={{ fontSize: 24, flexShrink: 0 }}>{tip.icon}</span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 800, color: tip.color, marginBottom: 4 }}>{tip.title}</div>
                    <div style={{ fontSize: 12, color: "#546E7A", lineHeight: 1.6 }}>{tip.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}