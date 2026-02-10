'use client'

import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

export default function Footer() {
  const { toast } = useToast()

  const handleComingSoon = (name: string) => {
    toast({
      title: 'Coming Soon!',
      description: `We're preparing an enhanced ${name} experience for you. Stay tuned!`,
      duration: 3000,
    })
  }

  return (
    <footer className="border-t border-border bg-muted/30 mt-16">
      {/* Decorative Islamic Pattern */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-4 border-b border-border/50">
          <div className="text-center text-sm text-muted-foreground">
            وَعِنْدَهُ مَفَاتِحُ الْغَيْبِ لَا يَعْلَمُهَا إِلَّا هُوَ
          </div>
          <div className="text-center text-xs text-muted-foreground mt-1">
            "With Him are the keys of the unseen; none knows them except Him."
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-playfair font-bold text-lg text-foreground">AI Hadiths</h3>
            <p className="text-sm text-muted-foreground">
              Empowering Islamic learning through intelligent hadith research and scholarship.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Platform</h4>
            <nav className="space-y-2">
              <button
                onClick={() => handleComingSoon('Search')}
                className="block text-sm text-muted-foreground cursor-not-allowed hover:text-muted-foreground transition-colors"
              >
                Search
              </button>
              <button
                onClick={() => handleComingSoon('Topics')}
                className="block text-sm text-muted-foreground cursor-not-allowed hover:text-muted-foreground transition-colors"
              >
                Topics
              </button>
              <button
                onClick={() => handleComingSoon('Scholars')}
                className="block text-sm text-muted-foreground cursor-not-allowed hover:text-muted-foreground transition-colors"
              >
                Scholars
              </button>
              <button
                onClick={() => handleComingSoon('Library')}
                className="block text-sm text-muted-foreground cursor-not-allowed hover:text-muted-foreground transition-colors"
              >
                Library
              </button>
            </nav>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Resources</h4>
            <nav className="space-y-2">
              <button
                onClick={() => handleComingSoon('Resources')}
                className="block text-sm text-muted-foreground cursor-not-allowed hover:text-muted-foreground transition-colors"
              >
                Learning Paths
              </button>
              <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                About Us
              </Link>
              <button
                onClick={() => handleComingSoon('Community')}
                className="block text-sm text-muted-foreground cursor-not-allowed hover:text-muted-foreground transition-colors"
              >
                Community
              </button>
              <button
                onClick={() => handleComingSoon('Settings')}
                className="block text-sm text-muted-foreground cursor-not-allowed hover:text-muted-foreground transition-colors"
              >
                Settings
              </button>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Contact</h4>
            <div className="space-y-2">
              <a
                href="mailto:info@aihadiths.com"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>info@aihadiths.com</span>
              </a>
              <a
                href="tel:+1234567890"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>+1 (234) 567-890</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-6 border-t border-border/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <div>© 2024 AI Hadiths. All rights reserved.</div>
            <div className="flex gap-6">
              <button
                onClick={() => handleComingSoon('Privacy Policy')}
                className="text-muted-foreground cursor-not-allowed hover:text-muted-foreground transition-colors"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => handleComingSoon('Terms of Service')}
                className="text-muted-foreground cursor-not-allowed hover:text-muted-foreground transition-colors"
              >
                Terms of Service
              </button>
              <button
                onClick={() => handleComingSoon('Cookie Policy')}
                className="text-muted-foreground cursor-not-allowed hover:text-muted-foreground transition-colors"
              >
                Cookie Policy
              </button>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="flex items-center justify-center gap-4 mt-6 pt-6 border-t border-border/50">
            <div className="text-center text-xs text-muted-foreground">
              <div className="font-semibold text-foreground mb-2">Trusted by Islamic Scholars</div>
              <div className="flex flex-wrap gap-4 justify-center">
                <span>Scholar Verified</span>
                <span>•</span>
                <span>Authentic Sources</span>
                <span>•</span>
                <span>Academic Integrity</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
