// Features Component
// Generated: 2025-08-30T09:49:53.774Z
// Template: features-c001
// Context: Page d'Accueil
// Position: pages.0.sections.1

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Bot, 
  Calendar, 
  BarChart3, 
  Cog, 
  Clock, 
  TrendingUp,
  Zap,
  Shield,
  Settings
} from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Bot,
      title: "Agent IA Autonome",
      description: "Intelligence artificielle avancée qui apprend de vos données de production pour optimiser continuellement vos processus.",
      badge: "IA"
    },
    {
      icon: Calendar,
      title: "Planification Intelligente",
      description: "Génération automatique de calendriers de production optimisés en tenant compte de toutes vos contraintes opérationnelles.",
      badge: "Planification"
    },
    {
      icon: BarChart3,
      title: "Optimisation Continue",
      description: "Analyse en temps réel des performances et ajustements automatiques pour maximiser votre rendement.",
      badge: "Performance"
    },
    {
      icon: Cog,
      title: "Intégration ERP",
      description: "Connexion native avec vos systèmes existants (SAP, Oracle, Microsoft Dynamics) sans disruption.",
      badge: "Intégration"
    },
    {
      icon: Clock,
      title: "Temps Réel",
      description: "Monitoring continu de votre production avec alertes intelligentes et recommandations proactives.",
      badge: "Monitoring"
    },
    {
      icon: TrendingUp,
      title: "Prédictions Avancées",
      description: "Anticipation des goulots d'étranglement et optimisation préventive de vos flux de production.",
      badge: "Prédictif"
    },
    {
      icon: Zap,
      title: "Déploiement Rapide",
      description: "Mise en œuvre en moins de 4 semaines avec formation complète de vos équipes.",
      badge: "Rapidité"
    },
    {
      icon: Shield,
      title: "Sécurité Industrielle",
      description: "Conformité aux standards industriels avec chiffrement de bout en bout et audit trail complet.",
      badge: "Sécurité"
    },
    {
      icon: Settings,
      title: "Personnalisation Totale",
      description: "Adaptation complète aux spécificités de votre secteur et de vos processus manufacturiers.",
      badge: "Flexibilité"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Fonctionnalités
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Tout ce dont vous avez besoin pour
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Révolutionner votre Production
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Des fonctionnalités d'intelligence artificielle industrielle conçues pour optimiser 
            vos opérations manufacturières et maximiser votre rentabilité.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Prêt à transformer votre production avec l'IA ?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Demander une Évaluation
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent/10 transition-colors">
              Télécharger la Brochure
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}