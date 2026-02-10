'use client'

import { useState } from 'react'
import Header from '@/components/header'
import Footer from '@/components/footer'
import HadithCard from '@/components/hadith-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { Search, Mic, ChevronDown } from 'lucide-react'
import { hadiths } from '@/data/hadiths'

const suggestedQuestions = [
  'What does Islam teach about kindness?',
  'How should we treat our parents?',
  'What is the importance of knowledge?',
  'What hadiths address charitable giving?',
  'How to attain spiritual tranquility?',
  'Islamic ethics in business dealings',
]

const recentSearches = [
  'Forgiveness in Islam',
  'Islamic prayer etiquette',
  'Dealing with anger',
  'Rights of neighbors',
]

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('all')
  const [openFilter, setOpenFilter] = useState(true)

  const filteredHadiths = searchQuery
    ? hadiths.filter(
      (h) =>
        h.translation.toLowerCase().includes(searchQuery.toLowerCase()) ||
        h.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
        h.arabicText.includes(searchQuery)
    )
    : hadiths

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1">
        {/* Search Header */}
        <section className="py-12 md:py-16 bg-gradient-to-b from-primary/5 to-accent/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-8 text-center">
              Search Hadiths
            </h1>

            {/* Main Search Box */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search hadiths, topics, or scholars..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 rounded-lg"
                />
              </div>
              <Button size="lg" className="rounded-lg whitespace-nowrap">
                <Mic className="w-4 h-4 mr-2" />
                Voice Search
              </Button>
            </div>
          </div>
        </section>

        {/* Content Area */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar - Filters */}
            <div className="lg:col-span-1">
              {/* Suggested Questions */}
              {!searchQuery && (
                <div className="mb-8">
                  <h3 className="font-semibold text-foreground mb-4">Suggested Questions</h3>
                  <div className="space-y-2">
                    {suggestedQuestions.map((question, i) => (
                      <button
                        key={i}
                        onClick={() => setSearchQuery(question)}
                        className="w-full text-left text-sm px-3 py-2 rounded-lg bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Recent Searches */}
              {!searchQuery && (
                <div className="mb-8">
                  <h3 className="font-semibold text-foreground mb-4">Recent Searches</h3>
                  <div className="space-y-2">
                    {recentSearches.map((search, i) => (
                      <button
                        key={i}
                        onClick={() => setSearchQuery(search)}
                        className="w-full text-left text-sm px-3 py-2 rounded-lg bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {search}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Filters */}
              <Collapsible open={openFilter} onOpenChange={setOpenFilter}>
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" className="w-full justify-between px-0 mb-4 hover:bg-transparent">
                    <span className="font-semibold text-foreground">Filters</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${openFilter ? 'rotate-180' : ''}`}
                    />
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-4">
                  {/* Collection Filter */}
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-2">Collection</h4>
                    <div className="space-y-2">
                      {['Muslim', 'Bukhari', 'At-Tirmidhi', 'Ibn Majah'].map((collection) => (
                        <label key={collection} className="flex items-center gap-2 text-sm">
                          <input type="checkbox" className="rounded" defaultChecked />
                          <span className="text-muted-foreground">{collection}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Authenticity Filter */}
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-2">Authenticity</h4>
                    <div className="space-y-2">
                      {['Sahih', 'Hasan', 'Daif'].map((auth) => (
                        <label key={auth} className="flex items-center gap-2 text-sm">
                          <input type="checkbox" className="rounded" defaultChecked />
                          <span className="text-muted-foreground">{auth}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Topic Filter */}
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-2">Topic</h4>
                    <div className="space-y-2">
                      {['Character & Ethics', 'Knowledge', 'Charity', 'Family'].map((topic) => (
                        <label key={topic} className="flex items-center gap-2 text-sm">
                          <input type="checkbox" className="rounded" defaultChecked />
                          <span className="text-muted-foreground">{topic}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Results Header */}
              <div className="mb-6">
                <p className="text-muted-foreground">
                  {filteredHadiths.length} result{filteredHadiths.length !== 1 ? 's' : ''} found
                  {searchQuery && ` for "${searchQuery}"`}
                </p>
              </div>

              {/* Tabs */}
              <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
                <TabsList className="grid w-full max-w-md grid-cols-4">
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="hadiths">Hadiths</TabsTrigger>
                  <TabsTrigger value="topics">Topics</TabsTrigger>
                  <TabsTrigger value="scholars">Scholars</TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="space-y-6 mt-6">
                  {filteredHadiths.length > 0 ? (
                    filteredHadiths.map((hadith) => (
                      <HadithCard key={hadith.id} hadith={hadith} />
                    ))
                  ) : (
                    <Card className="p-12 text-center">
                      <p className="text-muted-foreground mb-4">
                        {searchQuery
                          ? 'No hadiths found matching your search.'
                          : 'Enter a search query to find hadiths.'}
                      </p>
                      {searchQuery && (
                        <Button
                          variant="outline"
                          onClick={() => setSearchQuery('')}
                        >
                          Clear Search
                        </Button>
                      )}
                    </Card>
                  )}
                </TabsContent>

                <TabsContent value="hadiths" className="space-y-6 mt-6">
                  {filteredHadiths.length > 0 ? (
                    filteredHadiths.map((hadith) => (
                      <HadithCard key={hadith.id} hadith={hadith} />
                    ))
                  ) : (
                    <Card className="p-12 text-center">
                      <p className="text-muted-foreground">No hadiths found.</p>
                    </Card>
                  )}
                </TabsContent>

                <TabsContent value="topics" className="mt-6">
                  <Card className="p-12 text-center">
                    <p className="text-muted-foreground">Topic search coming soon.</p>
                  </Card>
                </TabsContent>

                <TabsContent value="scholars" className="mt-6">
                  <Card className="p-12 text-center">
                    <p className="text-muted-foreground">Scholar search coming soon.</p>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
