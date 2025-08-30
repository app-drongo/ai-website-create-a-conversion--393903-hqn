// Footer Component
// Generated: 2025-08-30T09:49:53.774Z
// Template: footer-c001
// Context: layout
// Position: layout.footer.0

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Github,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Heart,
  Bot,
  Factory,
  Calendar,
  Cog
} from "lucide-react"

export default function Footer() {
  const footerSections = [
    {
      title: "Produit",
      links: [
        { name: "Fonctionnalités", href: "#features" },
        { name: "Tarifs", href: "#pricing" },
        { name: "Planification IA", href: "/scheduling" },
        { name: "Intégrations", href: "/integrations" },
        { name: "API", href: "/api" },
        { name: "Documentation", href: "/docs" }
      ]
    },
    {
      title: "Solutions",
      links: [
        { name: "Industrie Automobile", href: "/automotive" },
        { name: "Aéronautique", href: "/aerospace" },
        { name: "Électronique", href: "/electronics" },
        { name: "Textile", href: "/textile" },
        { name: "Agroalimentaire", href: "/food" },
        { name: "Métallurgie", href: "/metallurgy" }
      ]
    },
    {
      title: "Ressources",
      links: [
        { name: "Centre d'aide", href: "/help" },
        { name: "Communauté", href: "/community" },
        { name: "Tutoriels", href: "/tutorials" },
        { name: "Webinaires", href: "/webinars" },
        { name: "Études de cas", href: "/case-studies" },
        { name: "Blog", href: "/blog" }
      ]
    },
    {
      title: "Entreprise",
      links: [
        { name: "À propos", href: "/about" },
        { name: "Carrières", href: "/careers" },
        { name: "Partenaires", href: "/partners" },
        { name: "Contact", href: "/contact" },
        { name: "Sécurité", href: "/security" },
        { name: "Conformité", href: "/compliance" }
      ]
    }
  ]

  const socialLinks = [
    { name: "Twitter", icon: Twitter, href: "https://twitter.com/producai" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com/company/producai" },
    { name: "GitHub", icon: Github, href: "https://github.com/producai" }
  ]

  return (
    <footer className="bg-background border-t border-border/50">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <div className="size-10 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                  <Bot className="size-5 text-background" />
                </div>
                <span className="font-bold text-xl text-foreground">ProducAI</span>
              </Link>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Révolutionnez votre production manufacturière avec notre agent IA de planification. 
                Optimisez vos ressources, réduisez les délais et maximisez votre efficacité opérationnelle.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">contact@producai.fr</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">+33 1 23 45 67 89</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">123 Avenue de l'Innovation, Lyon</span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h4 className="font-semibold text-sm text-foreground">Restez informé</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Votre email professionnel"
                  className="flex-1 px-3 py-2 text-sm border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
                <Button size="sm" className="px-3 bg-primary hover:bg-primary/90 text-background">
                  <ArrowRight className="size-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Recevez nos dernières actualités sur l'IA industrielle. Pas de spam, désinscription facile.
              </p>
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h4 className="font-semibold text-sm text-foreground">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link 
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border/50 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>© 2024 ProducAI. Tous droits réservés.</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline flex items-center gap-1">
                Conçu avec <Heart className="size-3 text-accent fill-current" /> pour l'industrie 4.0
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground mr-2">Suivez-nous:</span>
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <Link
                    key={index}
                    href={social.href}
                    aria-label={social.name}
                    className="size-8 rounded-md bg-muted hover:bg-primary/20 flex items-center justify-center transition-colors duration-200 group"
                  >
                    <Icon className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Additional Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-4 pt-4 border-t border-border/30">
            <Link href="/privacy" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Politique de confidentialité
            </Link>
            <Link href="/terms" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Conditions d'utilisation
            </Link>
            <Link href="/cookies" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Gestion des cookies
            </Link>
            <Link href="/rgpd" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              RGPD
            </Link>
            <Link href="/support" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Support technique
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}