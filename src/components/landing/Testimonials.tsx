"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"

const TESTIMONIALS = [
  {
    name: "Aminata Diallo",
    role: "UI/UX Designer",
    company: "Dakar",
    avatar: "AD",
    color: "from-violet-500 to-purple-600",
    stars: 5,
    text: "En moins de 10 minutes j'avais un portfolio que j'aurais mis des jours à coder. Les templates sont vraiment premium. J'ai décroché 3 clients en moins d'une semaine après avoir partagé mon lien.",
  },
  {
    name: "Ibrahima Ndiaye",
    role: "Développeur Full-Stack",
    company: "Saint-Louis",
    avatar: "IN",
    color: "from-blue-500 to-cyan-500",
    stars: 5,
    text: "Exactement ce dont j'avais besoin. L'analytics intégré me permet de voir quels recruteurs visitent mon portfolio. J'ai eu une offre d'emploi grâce à Portflow — c'est tout dire.",
  },
  {
    name: "Fatou Seck",
    role: "Photographe & Créatrice",
    company: "Thiès",
    avatar: "FS",
    color: "from-pink-500 to-rose-500",
    stars: 5,
    text: "Le template Artist est parfait pour montrer mon travail. Simple à personnaliser, élégant et professionnel. Mes clients potentiels sont impressionnés dès le premier clic.",
  },
  {
    name: "Moussa Traoré",
    role: "Product Manager",
    company: "Abidjan",
    avatar: "MT",
    color: "from-emerald-500 to-teal-500",
    stars: 5,
    text: "J'utilisais un site WordPress compliqué à gérer. Portflow m'a libéré de tout ça — je me concentre sur mon contenu, pas sur la technique. L'export PDF du CV est un vrai bonus.",
  },
  {
    name: "Rokhaya Badji",
    role: "Consultante RH",
    company: "Ziguinchor",
    avatar: "RB",
    color: "from-amber-500 to-orange-500",
    stars: 5,
    text: "Interface ultra intuitive, résultat professionnel. Je recommande Portflow à tous mes candidats — avoir un beau portfolio fait vraiment la différence dans leur recherche d'emploi.",
  },
  {
    name: "Cheikh Oumar Fall",
    role: "Architecte & Designer",
    company: "Dakar",
    avatar: "CF",
    color: "from-indigo-500 to-blue-500",
    stars: 5,
    text: "Portflow a compris qu'on a besoin de se présenter visuellement sans barrière technique. Mon portfolio reflète enfin mon niveau réel. Mes clients le citent lors des premiers rendez-vous.",
  },
]

export function Testimonials() {
  return (
    <section className="bg-[#0A0A0F] py-28 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-3">Témoignages</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white">
            Ils ont sauté le{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-violet-400">pas</span>
          </h2>
          <p className="mt-4 text-white/40 max-w-md mx-auto">
            Des professionnels comme vous qui ont transformé leur présence en ligne avec Portflow.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative p-6 rounded-2xl border border-white/8 bg-white/2 hover:bg-white/4 hover:border-white/12 transition-all group"
            >
              <Quote className="absolute top-5 right-5 w-6 h-6 text-white/5 group-hover:text-white/8 transition-colors" />

              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-4">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-sm text-white/60 leading-relaxed mb-5">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl bg-linear-to-br ${t.color} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-white/35">{t.role} · {t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-center"
        >
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {TESTIMONIALS.slice(0, 4).map((t) => (
                <div key={t.name} className={`w-8 h-8 rounded-full bg-linear-to-br ${t.color} flex items-center justify-center text-white text-[10px] font-bold border-2 border-[#0A0A0F]`}>
                  {t.avatar[0]}
                </div>
              ))}
            </div>
            <p className="text-sm text-white/40"><span className="text-white font-semibold">2 400+</span> portfolios créés</p>
          </div>
          <span className="text-white/10 hidden sm:block">·</span>
          <div className="flex items-center gap-1.5">
            {[1,2,3,4,5].map(n => <Star key={n} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
            <p className="text-sm text-white/40 ml-1"><span className="text-white font-semibold">4.9/5</span> de moyenne</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
