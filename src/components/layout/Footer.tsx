'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  brandName: 'Évasion Voyages',
  tagline: 'Découvrez le monde avec passion, créez des souvenirs inoubliables',
  description:
    'Votre agence de voyage de confiance depuis plus de 15 ans. Nous créons des expériences uniques et personnalisées pour tous vos voyages.',

  // Contact Information
  address: '123 Avenue des Voyageurs, 75001 Paris',
  phone: '+33 1 42 86 17 20',
  email: 'contact@evasion-voyages.fr',

  // Quick Links
  quickLinks: [
    { label: 'Accueil', href: '/' },
    { label: 'Destinations', href: '#destinations' },
    { label: 'À propos', href: '/about' },
  ],

  // Services
  services: [
    { label: 'Voyages sur mesure', href: '/services/custom' },
    { label: 'Voyages de groupe', href: '/services/group' },
    { label: "Voyages d'affaires", href: '/services/business' },
  ],

  // Legal Links
  legalLinks: [
    { label: 'Mentions légales', href: '/legal' },
    { label: 'Conditions générales', href: '/terms' },
  ],

  // Social Media
  socialLinks: [
    { platform: 'Facebook', href: 'https://facebook.com/evasionvoyages', icon: 'facebook' },
    { platform: 'Instagram', href: 'https://instagram.com/evasionvoyages', icon: 'instagram' },
    { platform: 'Twitter', href: 'https://twitter.com/evasionvoyages', icon: 'twitter' },
  ],

  // Certifications
  certifications: ['IATA', 'SNAV', 'Atout France'],
  copyright: '© 2024 Évasion Voyages. Tous droits réservés. | Licence IM075100234',

  // Newsletter
  newsletterTitle: 'Restez informé de nos offres',
  newsletterDescription: 'Recevez nos meilleures offres et conseils voyage',
  newsletterPlaceholder: 'Votre adresse email',
  newsletterButtonText: "S'abonner",
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleNavigation = (href: string) => {
    navigate(href);
  };

  const handleSocialClick = (href: string) => {
    if (typeof window !== 'undefined') {
      window.open(href, '_blank', 'noopener,noreferrer');
    }
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'facebook':
        return <Facebook className="h-5 w-5" />;
      case 'instagram':
        return <Instagram className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      default:
        return null;
    }
  };

  return (
    <footer id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-2">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold mb-4">
                <span data-editable="brandName">{config.brandName}</span>
              </h3>
              <p className="text-muted-foreground mb-4 text-lg italic">
                <span data-editable="tagline">{config.tagline}</span>
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                <span data-editable="description">{config.description}</span>
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span data-editable="address">{config.address}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Phone className="h-4 w-4 text-primary" />
                  <span data-editable="phone">{config.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Mail className="h-4 w-4 text-primary" />
                  <span data-editable="email">{config.email}</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Navigation</h4>
              <ul className="space-y-3">
                {config.quickLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 text-muted-foreground hover:text-primary justify-start"
                      onClick={() => handleNavigation(link.href)}
                      data-editable-href={`quickLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`quickLinks[${idx}].label`}>{link.label}</span>
                    </Button>
                  </li>
                ))}
              </ul>

              <h4 className="font-semibold mb-4 mt-8 text-foreground">Services</h4>
              <ul className="space-y-3">
                {config.services.map((service, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 text-muted-foreground hover:text-primary justify-start"
                      onClick={() => handleNavigation(service.href)}
                      data-editable-href={`services[${idx}].href`}
                      data-href={service.href}
                    >
                      <span data-editable={`services[${idx}].label`}>{service.label}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter & Social */}
            <div>
              <h4 className="font-semibold mb-4 text-foreground">
                <span data-editable="newsletterTitle">{config.newsletterTitle}</span>
              </h4>
              <p className="text-muted-foreground mb-4">
                <span data-editable="newsletterDescription">{config.newsletterDescription}</span>
              </p>

              <div className="flex gap-2 mb-6">
                <input
                  type="email"
                  placeholder={config.newsletterPlaceholder}
                  className="flex-1 px-3 py-2 bg-background border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  data-editable="newsletterPlaceholder"
                />
                <Button
                  size="sm"
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <span data-editable="newsletterButtonText">{config.newsletterButtonText}</span>
                </Button>
              </div>

              {/* Social Links */}
              <h4 className="font-semibold mb-4 text-foreground">Suivez-nous</h4>
              <div className="flex gap-3">
                {config.socialLinks.map((social, idx) => (
                  <Button
                    key={idx}
                    variant="outline"
                    size="icon"
                    className="hover:bg-primary hover:text-primary-foreground transition-colors"
                    onClick={() => handleSocialClick(social.href)}
                    data-editable-href={`socialLinks[${idx}].href`}
                    data-href={social.href}
                    aria-label={social.platform}
                  >
                    {renderIcon(social.icon)}
                  </Button>
                ))}
              </div>

              {/* Certifications */}
              <div className="mt-6">
                <h4 className="font-semibold mb-3 text-foreground">Certifications</h4>
                <div className="flex flex-wrap gap-2">
                  {config.certifications.map((cert, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md font-medium"
                      data-editable={`certifications[${idx}]`}
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Bottom Footer */}
        <div className="py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm text-center md:text-left">
              <span data-editable="copyright">{config.copyright}</span>
            </p>

            <div className="flex gap-6">
              {config.legalLinks.map((link, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  className="h-auto p-0 text-muted-foreground hover:text-primary text-sm"
                  onClick={() => handleNavigation(link.href)}
                  data-editable-href={`legalLinks[${idx}].href`}
                  data-href={link.href}
                >
                  <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
