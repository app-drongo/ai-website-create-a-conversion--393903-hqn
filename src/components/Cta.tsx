// Cta Component
// Generated: 2025-08-30T09:49:53.775Z
// Template: cta-c001
// Context: Page d'Accueil
// Position: pages.0.sections.6

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Bot, Factory, TrendingUp, Clock } from "lucide-react"

export default function Cta() {
  const stats = [
    { value: "85%", label: "Réduction des retards", icon: Clock },
    { value: "40%", label: "Gain de productivité", icon: TrendingUp },
    { value: "200+", label: "Usines équipées", icon: Factory },
    { value: "24/7", label: "Agent IA actif", icon: Bot }
  ]

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
      <div className="absolute top-0 left-1/4 size-96 bg-primary/20 rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-0 right-1/4 size-96 bg-accent/20 rounded-full blur-3xl opacity-20" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Main CTA */}
        <Card className="border-primary/20 bg-background/80 backdrop-blur-sm shadow-2xl shadow-primary/10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
          
          <CardContent className="relative p-12 lg:p-16">
            <div className="text-center max-w-4xl mx-auto">
              {/* Badge */}
              <div className="inline-flex items-center px-4 py-2 bg-accent/10 border border-accent/20 rounded-full text-sm font-medium text-accent mb-8">
                <Bot className="size-4 mr-2" />
                Déploiement Immédiat Disponible
              </div>

              {/* Main Heading */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight">
                Prêt à Révolutionner Votre
                <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Planification de Production ?
                </span>
              </h2>

              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
                Rejoignez les directeurs de production qui ont choisi ProducAI pour optimiser 
                leurs opérations manufacturières. Démarrez votre transformation industrielle dès aujourd'hui.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                <Button size="lg" className="group text-base px-8 py-4 bg-primary hover:bg-primary/90">
                  Déployer Mon Agent IA
                  <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button size="lg" variant="outline" className="text-base px-8 py-4 border-primary text-primary hover:bg-primary/10">
                  Planifier une Démonstration
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="text-center mb-12">
                <p className="text-sm text-muted-foreground mb-6">
                  Adopté par les leaders de l'industrie manufacturière
                </p>
                <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
                  {/* Company logos placeholders */}
                  {[...Array(5)].map((_, i) => (
                    <div 
                      key={i} 
                      className="h-8 w-24 bg-gradient-to-r from-muted to-muted/50 rounded opacity-50"
                    />
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {stats.map((stat, index) => {
                  const Icon = stat.icon
                  return (
                    <div key={index} className="text-center">
                      <div className="size-12 mx-auto mb-3 rounded-full bg-primary/10 flex items-center justify-center">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <div className="text-2xl lg:text-3xl font-bold text-foreground mb-1">
                        {stat.value}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bottom Section */}
        <div className="text-center mt-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="space-y-2">
              <div className="size-12 mx-auto rounded-full bg-accent/10 flex items-center justify-center mb-3">
                <div className="size-6 rounded-full bg-accent" />
              </div>
              <h3 className="font-semibold">Essai Gratuit 30 Jours</h3>
              <p className="text-sm text-muted-foreground">
                Test complet sans engagement, support inclus
              </p>
            </div>
            
            <div className="space-y-2">
              <div className="size-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <Factory className="size-6 text-primary" />
              </div>
              <h3 className="font-semibold">Intégration Rapide</h3>
              <p className="text-sm text-muted-foreground">
                Compatible avec vos systèmes ERP existants
              </p>
            </div>
            
            <div className="space-y-2">
              <div className="size-12 mx-auto rounded-full bg-secondary/10 flex items-center justify-center mb-3">
                <Bot className="size-6 text-secondary" />
              </div>
              <h3 className="font-semibold">IA Spécialisée</h3>
              <p className="text-sm text-muted-foreground">
                Agent formé spécifiquement pour l'industrie manufacturière
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}