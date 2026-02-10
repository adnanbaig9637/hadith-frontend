import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { BookOpen, Video, FileText, List } from 'lucide-react'

export default function ResourcesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="py-12 md:py-16 bg-gradient-to-b from-primary/5 to-accent/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">
              Learning Resources
            </h1>
            <p className="text-lg text-muted-foreground">
              Comprehensive guides, video lectures, and reference materials for Islamic learning.
            </p>
          </div>
        </section>

        {/* Content Tabs */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Tabs defaultValue="paths" className="w-full">
              <TabsList className="grid w-full max-w-2xl grid-cols-4">
                <TabsTrigger value="paths">Paths</TabsTrigger>
                <TabsTrigger value="collections">Collections</TabsTrigger>
                <TabsTrigger value="lectures">Lectures</TabsTrigger>
                <TabsTrigger value="glossary">Glossary</TabsTrigger>
              </TabsList>

              {/* Learning Paths */}
              <TabsContent value="paths" className="space-y-6 mt-6">
                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <BookOpen className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-foreground mb-2">
                        Hadith Fundamentals
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Learn the basics of hadith sciences, authentication, and interpretation.
                      </p>
                      <Button variant="outline" size="sm">
                        Start Path
                      </Button>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <BookOpen className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-foreground mb-2">
                        Islamic Ethics & Character
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Explore hadiths and teachings on Islamic morality and personal development.
                      </p>
                      <Button variant="outline" size="sm">
                        Start Path
                      </Button>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <BookOpen className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg text-foreground mb-2">
                        Family & Relationships
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Understanding Islamic teachings on marriage, family, and kinship.
                      </p>
                      <Button variant="outline" size="sm">
                        Start Path
                      </Button>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              {/* Collections */}
              <TabsContent value="collections" className="space-y-6 mt-6">
                {['Sahih Bukhari', 'Sahih Muslim', 'Sunan At-Tirmidhi', 'Sunan Ibn Majah'].map(
                  (collection) => (
                    <Card key={collection} className="p-6">
                      <h3 className="font-semibold text-foreground mb-2">{collection}</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        A comprehensive collection of authenticated hadiths organized by topic.
                      </p>
                      <Button variant="outline" size="sm">
                        Browse Collection
                      </Button>
                    </Card>
                  )
                )}
              </TabsContent>

              {/* Video Lectures */}
              <TabsContent value="lectures" className="space-y-6 mt-6">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Card key={i} className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
                        <Video className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-2">
                          Understanding Hadith Sciences
                        </h3>
                        <p className="text-xs text-muted-foreground mb-2">45 minutes • Dr. Ahmed Al-Aziz</p>
                        <p className="text-sm text-muted-foreground mb-4">
                          A comprehensive introduction to the sciences of hadith authentication.
                        </p>
                        <Button variant="outline" size="sm">
                          Watch Lecture
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </TabsContent>

              {/* Glossary */}
              <TabsContent value="glossary" className="space-y-4 mt-6">
                {[
                  { term: 'Hadith', definition: 'A report of the sayings, doings, or approvals of Prophet Muhammad.' },
                  { term: 'Sahih', definition: 'Authenticated; a hadith with a strong and unbroken chain of narration.' },
                  { term: 'Isnad', definition: 'The chain of narrators in a hadith, vital for authentication.' },
                  { term: 'Sahabah', definition: 'The Companions of Prophet Muhammad who transmitted his teachings.' },
                ].map((item) => (
                  <Card key={item.term} className="p-4">
                    <h4 className="font-semibold text-foreground mb-2">{item.term}</h4>
                    <p className="text-sm text-muted-foreground">{item.definition}</p>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
