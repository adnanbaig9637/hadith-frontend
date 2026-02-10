'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Mic, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { topics } from '@/data/topics'
import { suggestedQuestions } from '@/data/ai-responses'

export default function QueryPage() {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [selectedCollection, setSelectedCollection] = useState('all')
  const [selectedAuthenticity, setSelectedAuthenticity] = useState('all')
  const [selectedScholar, setSelectedScholar] = useState('all')
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'What does Islam say about honesty?',
    'Hadith about patience',
  ])

  const handleSubmit = (searchQuery: string) => {
    if (searchQuery.trim()) {
      // Add to recent searches
      setRecentSearches([searchQuery, ...recentSearches.filter(s => s !== searchQuery).slice(0, 4)])
      
      // Redirect to results page with query parameter
      router.push(`/query/results?q=${encodeURIComponent(searchQuery)}&collection=${selectedCollection}&authenticity=${selectedAuthenticity}`)
    }
  }

  const handleVoiceInput = async () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
      const recognition = new SpeechRecognition()
      
      recognition.onstart = () => setIsListening(true)
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript
        setQuery(transcript)
      }
      recognition.onend = () => setIsListening(false)
      
      recognition.start()
    } else {
      alert('Speech recognition not supported in your browser')
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-12 sm:py-16 lg:py-20">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="font-playfair text-4xl sm:text-5xl font-bold text-primary mb-4">
            Ask About Hadith
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Ask any question about Islamic teachings and get answers backed by authentic hadiths
          </p>

          {/* Main Search Box */}
          <div className="mb-8">
            <div className="flex gap-2 bg-card border border-border rounded-xl p-2 shadow-lg">
              <Input
                type="text"
                placeholder="Ask me anything about Hadith... (e.g., 'What did Prophet say about kindness to parents?')"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit(query)}
                className="flex-1 border-0 focus-visible:ring-0 bg-transparent text-base"
              />
              <Button
                onClick={handleVoiceInput}
                size="icon"
                variant="ghost"
                className={`rounded-lg ${isListening ? 'bg-red-100 dark:bg-red-900' : ''}`}
              >
                <Mic className={`w-5 h-5 ${isListening ? 'text-red-600' : 'text-muted-foreground'}`} />
              </Button>
              <Button
                onClick={() => handleSubmit(query)}
                className="rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
            {isListening && (
              <p className="text-sm text-muted-foreground mt-2 animate-pulse">
                Listening...
              </p>
            )}
          </div>

          {/* Advanced Filters */}
          <div className="mb-8">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 mx-auto text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Advanced Filters
              {showFilters ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>

            {showFilters && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
                {/* Collection Filter */}
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">
                    Collection
                  </label>
                  <select
                    value={selectedCollection}
                    onChange={(e) => setSelectedCollection(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm"
                  >
                    <option value="all">All Collections</option>
                    <option value="bukhari">Sahih al-Bukhari</option>
                    <option value="muslim">Sahih Muslim</option>
                    <option value="tirmidhi">Jami at-Tirmidhi</option>
                    <option value="nasai">Sunan an-Nasai</option>
                  </select>
                </div>

                {/* Authenticity Filter */}
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">
                    Authenticity Level
                  </label>
                  <select
                    value={selectedAuthenticity}
                    onChange={(e) => setSelectedAuthenticity(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm"
                  >
                    <option value="all">All Levels</option>
                    <option value="sahih">Sahih (Authentic)</option>
                    <option value="hasan">Hasan (Good)</option>
                    <option value="daif">Daif (Weak)</option>
                  </select>
                </div>

                {/* Scholar Filter */}
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">
                    Scholar Preference
                  </label>
                  <select
                    value={selectedScholar}
                    onChange={(e) => setSelectedScholar(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm"
                  >
                    <option value="all">All Scholars</option>
                    <option value="bukhari">Al-Bukhari</option>
                    <option value="muslim">Muslim ibn al-Hajjaj</option>
                    <option value="tirmidhi">At-Tirmidhi</option>
                    <option value="nasai">An-Nasai</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <div className="mb-12">
              <h3 className="text-sm font-medium text-foreground mb-3">Recent Searches</h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {recentSearches.map((search, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSubmit(search)}
                    className="px-3 py-1.5 rounded-full bg-secondary/20 text-secondary-foreground text-sm hover:bg-secondary/30 transition-colors"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Suggested Questions */}
          <div className="mb-12">
            <h3 className="text-sm font-medium text-foreground mb-4">Popular Questions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
              {suggestedQuestions.slice(0, 4).map((question, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSubmit(question)}
                  className="p-4 text-left rounded-lg border border-border bg-card hover:border-primary hover:bg-card/50 transition-all hover:shadow-md"
                >
                  <p className="text-sm text-foreground line-clamp-2">{question}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Browse by Topic */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-4">Browse by Topic</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {topics.slice(0, 6).map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => handleSubmit(`Tell me about ${topic.title}`)}
                  className="p-4 rounded-lg border border-border bg-card hover:border-accent hover:bg-accent/10 transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-colors flex-shrink-0">
                      <span className="text-lg">{topic.title.charAt(0)}</span>
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-foreground text-sm mb-1">{topic.title}</p>
                      <p className="text-xs text-muted-foreground">{topic.hadithCount} hadiths</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
