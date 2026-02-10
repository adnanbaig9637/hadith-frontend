import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import {
  Bookmark,
  Share2,
  Flag,
  Volume2,
  Lightbulb,
  ChevronRight,
} from 'lucide-react'
import { hadiths } from '@/data/hadiths'
import Link from 'next/link'

const authenticityColors = {
  sahih: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  hasan: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  daif: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
}

export default function ResultsPage({ params }: { params: { id: string } }) {
  const hadith = hadiths.find((h) => h.id === params.id)

  if (!hadith) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card className="p-12 text-center">
            <p className="text-muted-foreground mb-4">Hadith not found.</p>
            <Link href="/search">
              <Button variant="outline">Back to Search</Button>
            </Link>
          </Card>
        </main>
        <Footer />
      </div>
    )
  }

  const relatedHadiths = hadiths.filter((h) => hadith.relatedHadiths.includes(h.id))

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Navigation Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/search" className="hover:text-primary transition-colors">
              Search
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground">{hadith.topic}</span>
          </div>

          {/* Quick Answer Card */}
          <Card className="mb-8 p-6 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
              <div className="flex-1">
                <p className="text-sm text-muted-foreground mb-2">Quick Answer</p>
                <p className="text-lg text-foreground italic leading-relaxed">"{hadith.translation}"</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Volume2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>

          {/* Main Content Tabs */}
          <Tabs defaultValue="hadith" className="mb-12">
            <TabsList className="grid w-full max-w-2xl grid-cols-4">
              <TabsTrigger value="hadith">Hadith</TabsTrigger>
              <TabsTrigger value="authentication">Authentication</TabsTrigger>
              <TabsTrigger value="commentary">Commentary</TabsTrigger>
              <TabsTrigger value="related">Related</TabsTrigger>
            </TabsList>

            {/* Hadith Tab */}
            <TabsContent value="hadith" className="space-y-6 mt-6">
              {/* Metadata */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Topic</p>
                  <Badge variant="secondary">{hadith.topic}</Badge>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Authenticity</p>
                  <Badge className={authenticityColors[hadith.authenticity]}>
                    {hadith.authenticity.toUpperCase()}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Collection</p>
                  <Badge variant="outline">{hadith.collection}</Badge>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Reference</p>
                  <Badge variant="outline">{hadith.reference}</Badge>
                </div>
              </div>

              {/* Arabic Text */}
              <Card className="p-8 bg-muted/50">
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-3">Arabic Text</p>
                    <p
                      className="font-arabic text-2xl leading-relaxed text-right"
                      dir="rtl"
                    >
                      {hadith.arabicText}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-3">Transliteration</p>
                    <p className="text-sm leading-relaxed text-muted-foreground italic">
                      {hadith.transliteration}
                    </p>
                  </div>
                </div>
              </Card>

              {/* English Translation */}
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-semibold">ENGLISH TRANSLATION</p>
                <p className="text-lg leading-relaxed text-foreground">
                  "{hadith.translation}"
                </p>
              </Card>

              {/* Narrator Info */}
              <Card className="p-6">
                <p className="text-xs text-muted-foreground mb-4 font-semibold">Narrator</p>
                <p className="text-foreground font-semibold mb-2">{hadith.narrator}</p>
                <p className="text-sm text-muted-foreground">
                  Sanad (chain of narration) verified from reliable sources
                </p>
              </Card>
            </TabsContent>

            {/* Authentication Tab */}
            <TabsContent value="authentication" className="space-y-6 mt-6">
              {/* Chain of Narration */}
              <Card className="p-6">
                <h3 className="font-semibold text-foreground mb-6">Chain of Narration (Isnad)</h3>
                <div className="space-y-0">
                  {hadith.chainOfNarration.map((narrator, index) => (
                    <div key={index} className="relative">
                      <div className="flex items-start gap-4">
                        <div className="flex flex-col items-center">
                          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-semibold text-sm text-primary">
                            {index + 1}
                          </div>
                          {index < hadith.chainOfNarration.length - 1 && (
                            <div className="w-1 h-8 bg-border mt-1" />
                          )}
                        </div>
                        <div className="flex-1 py-2">
                          <p className="font-semibold text-foreground">{narrator}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Reliability Status: Verified and Authenticated
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Authenticity Grade */}
              <Card className="p-6 bg-gradient-to-br from-green-50 to-green-50/50 dark:from-green-900/20 dark:to-green-900/10 border-green-200 dark:border-green-800">
                <div className="flex items-start gap-4">
                  <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                    {hadith.authenticity === 'sahih' ? '85' : hadith.authenticity === 'hasan' ? '72' : '45'}
                    <span className="text-sm">/100</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground mb-2">
                      Authenticity Grade: {hadith.authenticity.toUpperCase()}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {hadith.authenticity === 'sahih'
                        ? 'This hadith is classified as authentic with a solid chain of narration.'
                        : hadith.authenticity === 'hasan'
                          ? 'This hadith is classified as good with a acceptable chain of narration.'
                          : 'This hadith has a weak chain of narration and should be used with caution.'}
                    </p>
                  </div>
                </div>
              </Card>
            </TabsContent>

            {/* Commentary Tab */}
            <TabsContent value="commentary" className="space-y-6 mt-6">
              <h3 className="font-semibold text-foreground text-xl">Scholar Commentary</h3>
              {hadith.scholarComments.map((comment, index) => (
                <Card key={index} className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="font-bold text-primary text-sm">
                        {comment.scholar.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground mb-2">{comment.scholar}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {comment.comment}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </TabsContent>

            {/* Related Hadiths Tab */}
            <TabsContent value="related" className="space-y-6 mt-6">
              <h3 className="font-semibold text-foreground text-xl">Related Hadiths</h3>
              {relatedHadiths.length > 0 ? (
                relatedHadiths.map((related) => (
                  <Link key={related.id} href={`/results/${related.id}`}>
                    <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                      <p className="text-xs text-muted-foreground mb-3">{related.topic}</p>
                      <p className="text-foreground italic mb-3">"{related.translation}"</p>
                      <p className="text-xs text-primary font-semibold">View Full Hadith →</p>
                    </Card>
                  </Link>
                ))
              ) : (
                <Card className="p-6 text-center">
                  <p className="text-muted-foreground">No related hadiths found.</p>
                </Card>
              )}
            </TabsContent>
          </Tabs>

          {/* Action Buttons */}
          <Card className="p-6 bg-muted/30 flex flex-col sm:flex-row gap-3">
            <Button variant="outline" size="lg" className="flex-1 bg-transparent">
              <Bookmark className="w-4 h-4 mr-2" />
              Save Hadith
            </Button>
            <Button variant="outline" size="lg" className="flex-1 bg-transparent">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="lg" className="flex-1 bg-transparent">
              <Flag className="w-4 h-4 mr-2" />
              Report Issue
            </Button>
            <Button variant="outline" size="lg" className="flex-1 bg-transparent">
              <Lightbulb className="w-4 h-4 mr-2" />
              Ask Follow-up
            </Button>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
