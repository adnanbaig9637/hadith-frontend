'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ThemeToggle } from './theme-toggle'
import { useToast } from '@/hooks/use-toast'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { toast } = useToast()

  const handleComingSoon = (name: string) => {
    toast({
      title: 'Coming Soon!',
      description: `We're preparing an enhanced ${name} experience for you. Stay tuned!`,
      duration: 3000,
    })
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-playfair text-xl font-bold text-primary">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">AI</span>
            </div>
            <span>Hadiths</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/query" className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors group">
              <Sparkles className="w-4 h-4 group-hover:scale-110 transition-transform" />
              AI Agent
            </Link>
            <button
              onClick={() => handleComingSoon('Search')}
              className="text-sm text-muted-foreground cursor-not-allowed hover:text-muted-foreground transition-colors"
            >
              Search
            </button>
            <button
              onClick={() => handleComingSoon('Topics')}
              className="text-sm text-muted-foreground cursor-not-allowed hover:text-muted-foreground transition-colors"
            >
              Topics
            </button>
            <button
              onClick={() => handleComingSoon('Library')}
              className="text-sm text-muted-foreground cursor-not-allowed hover:text-muted-foreground transition-colors"
            >
              Library
            </button>
            <button
              onClick={() => handleComingSoon('Scholars')}
              className="text-sm text-muted-foreground cursor-not-allowed hover:text-muted-foreground transition-colors"
            >
              Scholars
            </button>
            <button
              onClick={() => handleComingSoon('Resources')}
              className="text-sm text-muted-foreground cursor-not-allowed hover:text-muted-foreground transition-colors"
            >
              Resources
            </button>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden rounded-lg"
            >
              {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </Button>

            {/* Profile Button */}
            <Button
              variant="outline"
              className="rounded-full w-10 h-10 p-0 hidden sm:flex items-center justify-center bg-transparent"
            >
              <span className="text-xs font-semibold">AH</span>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            <div className="space-y-2">
              <Link
                href="/query"
                className="flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-muted rounded-lg"
              >
                <Sparkles className="w-4 h-4" />
                AI Agent
              </Link>
              <button
                onClick={() => handleComingSoon('Search')}
                className="w-full text-left px-4 py-2 text-sm text-muted-foreground cursor-not-allowed rounded-lg"
              >
                Search
              </button>
              <button
                onClick={() => handleComingSoon('Topics')}
                className="w-full text-left px-4 py-2 text-sm text-muted-foreground cursor-not-allowed rounded-lg"
              >
                Topics
              </button>
              <button
                onClick={() => handleComingSoon('Library')}
                className="w-full text-left px-4 py-2 text-sm text-muted-foreground cursor-not-allowed rounded-lg"
              >
                Library
              </button>
              <button
                onClick={() => handleComingSoon('Scholars')}
                className="w-full text-left px-4 py-2 text-sm text-muted-foreground cursor-not-allowed rounded-lg"
              >
                Scholars
              </button>
              <button
                onClick={() => handleComingSoon('Resources')}
                className="w-full text-left px-4 py-2 text-sm text-muted-foreground cursor-not-allowed rounded-lg"
              >
                Resources
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
