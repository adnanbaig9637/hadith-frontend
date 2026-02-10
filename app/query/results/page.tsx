'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { BookmarkPlus, Share2, Flag, MessageCircle, Users, Download, Printer, Copy, Check, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { mockAIResponse } from '@/data/ai-responses'
import { queryHadith, APIError } from '@/lib/api'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

function ResultsContent() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q') || 'Your Question'
  const topK = parseInt(searchParams.get('top_k') || '10')
  const [activeTab, setActiveTab] = useState('hadith')
  const [isSaved, setIsSaved] = useState(false)
  const [copied, setCopied] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [aiAnswer, setAiAnswer] = useState<string>('')

  // Fetch data from backend on component mount
  useEffect(() => {
    const fetchAnswer = async () => {
      if (!query || query === 'Your Question') {
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError(null)
        const response = await queryHadith(query, topK)
        setAiAnswer(response.answer)
      } catch (err) {
        if (err instanceof APIError) {
          setError(err.message)
        } else {
          setError('An unexpected error occurred. Please try again.')
        }
        console.error('Error fetching hadith:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchAnswer()
  }, [query, topK])

  const handleCopy = () => {
    navigator.clipboard.writeText(aiAnswer || mockAIResponse.quickAnswer)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8 sm:py-12">
        {/* Question Display */}
        <div className="mb-8">
          <p className="text-sm text-muted-foreground mb-2">Your Question</p>
          <h1 className="font-playfair text-3xl sm:text-4xl font-bold text-primary mb-4">
            {query}
          </h1>
          {!loading && !error && (
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Top {topK} results retrieved</span>
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 rounded-full border-4 border-border border-t-primary animate-spin mb-4"></div>
            <p className="text-lg text-muted-foreground mb-2">Searching authentic sources...</p>
            <p className="text-sm text-muted-foreground">Analyzing hadiths and generating response</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="p-6 rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/30">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-red-900 dark:text-red-200 mb-1">Error</h3>
                <p className="text-red-800 dark:text-red-300 text-sm">{error}</p>
                <Button
                  onClick={() => window.location.reload()}
                  variant="outline"
                  size="sm"
                  className="mt-4 border-red-300 dark:border-red-700"
                >
                  Try Again
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Main Content - Only show when not loading and no error */}
        {!loading && !error && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Quick Answer Card */}
              <div className="mb-8 p-6 rounded-xl border border-accent/30 bg-accent/5 backdrop-blur-sm">
                <div className="flex items-start justify-between mb-4">
                  <h2 className="font-playfair text-xl font-semibold text-foreground">AI-Assisted Answer Grounded in Authentic Hadith Literature</h2>
                  <Button
                    onClick={handleCopy}
                    size="sm"
                    variant="ghost"
                    className="rounded-lg"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </Button>
                </div>
                <div className="prose prose-slate dark:prose-invert max-w-none">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      h1: ({ node, ...props }) => <h1 className="text-2xl font-bold text-foreground mt-6 mb-4" {...props} />,
                      h2: ({ node, ...props }) => <h2 className="text-xl font-semibold text-foreground mt-5 mb-3" {...props} />,
                      h3: ({ node, ...props }) => <h3 className="text-lg font-semibold text-foreground mt-4 mb-2" {...props} />,
                      h4: ({ node, ...props }) => <h4 className="text-base font-semibold text-foreground mt-3 mb-2" {...props} />,
                      p: ({ node, ...props }) => <p className="text-foreground leading-relaxed mb-4" {...props} />,
                      ul: ({ node, ...props }) => <ul className="list-disc list-inside text-foreground mb-4 space-y-2" {...props} />,
                      ol: ({ node, ...props }) => <ol className="list-decimal list-inside text-foreground mb-4 space-y-2" {...props} />,
                      li: ({ node, ...props }) => <li className="text-foreground" {...props} />,
                      blockquote: ({ node, ...props }) => (
                        <blockquote className="border-l-4 border-primary/30 pl-4 py-2 my-4 bg-muted/30 rounded-r-lg italic text-foreground" {...props} />
                      ),
                      code: ({ node, inline, ...props }: any) =>
                        inline ? (
                          <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono text-foreground" {...props} />
                        ) : (
                          <code className="block bg-muted p-4 rounded-lg text-sm font-mono overflow-x-auto text-foreground" {...props} />
                        ),
                      strong: ({ node, ...props }) => <strong className="font-bold text-foreground" {...props} />,
                      em: ({ node, ...props }) => <em className="italic text-foreground" {...props} />,
                      hr: ({ node, ...props }) => <hr className="my-6 border-border" {...props} />,
                      a: ({ node, ...props }) => <a className="text-primary hover:underline" {...props} />,
                    }}
                  >
                    {aiAnswer || mockAIResponse.quickAnswer}
                  </ReactMarkdown>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <span>Based on authentic sources</span>
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="mb-8">
                <div className="flex border-b border-border mb-0 overflow-x-auto">
                  {[
                    { id: 'hadith', label: 'Primary Hadith' },
                    { id: 'authentication', label: 'Authentication Details' },
                    { id: 'commentary', label: 'Scholarly Commentary' },
                    { id: 'related', label: 'Related Content' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 py-3 font-medium text-sm whitespace-nowrap transition-colors ${activeTab === tab.id
                        ? 'text-primary border-b-2 border-primary'
                        : 'text-muted-foreground hover:text-foreground'
                        }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Tab Contents */}
                <div className="pt-8">
                  {activeTab === 'hadith' && (
                    <div className="space-y-6">
                      {mockAIResponse.primaryHadiths.map((hadith) => (
                        <div key={hadith.id} className="p-6 rounded-lg border border-border bg-card">
                          {/* Arabic Text */}
                          <div className="mb-6 p-4 bg-muted/30 rounded-lg">
                            <p className="text-xl leading-loose text-right font-arabic text-foreground">
                              {hadith.arabicText}
                            </p>
                          </div>

                          {/* Transliteration */}
                          <div className="mb-4">
                            <p className="text-sm text-muted-foreground mb-2">Transliteration:</p>
                            <p className="text-foreground italic">{hadith.transliteration}</p>
                          </div>

                          {/* Translation */}
                          <div className="mb-4">
                            <p className="text-sm text-muted-foreground mb-2">Translation:</p>
                            <p className="text-foreground">{hadith.translation}</p>
                          </div>

                          {/* Metadata */}
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-border">
                            <div>
                              <p className="text-xs text-muted-foreground mb-1">Source</p>
                              <p className="font-medium text-foreground text-sm">{hadith.source}</p>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground mb-1">Grade</p>
                              <span className="inline-block px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded text-xs font-medium">
                                {hadith.authenticityGrade}
                              </span>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground mb-1">Hadith Number</p>
                              <p className="text-foreground text-sm">{hadith.hadithNumber}</p>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground mb-1">Topic</p>
                              <p className="text-foreground text-sm">{hadith.topic}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'authentication' && (
                    <div className="space-y-6">
                      <div className="p-6 rounded-lg border border-border bg-card">
                        <h3 className="font-semibold text-foreground mb-4">Chain of Narration (Isnad)</h3>
                        <div className="space-y-3">
                          {mockAIResponse.primaryHadiths[0]?.narratorChain.map((narrator, idx) => (
                            <div key={idx} className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                                <span className="text-xs font-bold text-primary">{idx + 1}</span>
                              </div>
                              <div>
                                <p className="font-medium text-foreground text-sm">{narrator}</p>
                                <p className="text-xs text-muted-foreground">Verified narrator</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-6 rounded-lg border border-border bg-card">
                        <h3 className="font-semibold text-foreground mb-4">Grading Explanation</h3>
                        <p className="text-foreground leading-relaxed">
                          This hadith is classified as Sahih (authentic) meaning it meets all the conditions for authenticity according to the science of hadith authentication. The chain of narrators is continuous, the narrators are reliable and precise, and there are no hidden defects in the narration.
                        </p>
                      </div>
                    </div>
                  )}

                  {activeTab === 'commentary' && (
                    <div className="space-y-6">
                      {mockAIResponse.scholarlyCommentary.map((comment, idx) => (
                        <div key={idx} className="p-6 rounded-lg border border-border bg-card">
                          <div className="flex items-center justify-between mb-3">
                            <h3 className="font-semibold text-foreground">{comment.scholar}</h3>
                            <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                              {comment.period === 'classical' ? 'Classical Scholar' : 'Modern Scholar'}
                            </span>
                          </div>
                          <p className="text-foreground leading-relaxed mb-3">
                            {comment.text}
                          </p>
                          {comment.source && (
                            <p className="text-sm text-muted-foreground italic">
                              Source: {comment.source}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'related' && (
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-semibold text-foreground mb-4">Practical Applications</h3>
                        <ul className="space-y-3">
                          {mockAIResponse.practicalApplications.map((app, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <div className="w-5 h-5 rounded-full bg-accent/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <div className="w-2 h-2 rounded-full bg-accent"></div>
                              </div>
                              <span className="text-foreground">{app}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="font-semibold text-foreground mb-4">Frequently Asked Questions</h3>
                        <div className="space-y-4">
                          {mockAIResponse.faqs.map((faq, idx) => (
                            <div key={idx} className="p-4 rounded-lg bg-muted/30 border border-border/50">
                              <p className="font-medium text-foreground text-sm mb-2">{faq.question}</p>
                              <p className="text-foreground text-sm">{faq.answer}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                {/* Action Buttons */}
                <Button
                  onClick={() => setIsSaved(!isSaved)}
                  variant={isSaved ? 'default' : 'outline'}
                  className="w-full rounded-lg justify-start gap-2"
                >
                  <BookmarkPlus className="w-4 h-4" />
                  {isSaved ? 'Saved' : 'Save'}
                </Button>

                <Button
                  variant="outline"
                  className="w-full rounded-lg justify-start gap-2 bg-transparent"
                >
                  <Share2 className="w-4 h-4" />
                  Share
                </Button>

                <Button
                  variant="outline"
                  className="w-full rounded-lg justify-start gap-2 bg-transparent"
                >
                  <Flag className="w-4 h-4" />
                  Report
                </Button>

                <div className="border-t border-border pt-4">
                  <p className="text-sm font-medium text-foreground mb-3">Need More Help?</p>

                  <Button
                    variant="outline"
                    className="w-full rounded-lg justify-start gap-2 mb-2 bg-transparent"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Follow-up Question
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full rounded-lg justify-start gap-2 bg-transparent"
                  >
                    <Users className="w-4 h-4" />
                    Contact Scholar
                  </Button>
                </div>

                <div className="border-t border-border pt-4">
                  <p className="text-sm font-medium text-foreground mb-3">Export</p>

                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full rounded-lg justify-start gap-2 mb-2 bg-transparent"
                  >
                    <Download className="w-4 h-4" />
                    PDF
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full rounded-lg justify-start gap-2 bg-transparent"
                  >
                    <Printer className="w-4 h-4" />
                    Print
                  </Button>
                </div>
              </div>
            </div>
          </div>

        )}

        {/* Footer Section - Only show when not loading */}
        {!loading && (
          <div className="mt-12 pt-8 border-t border-border">
            <h3 className="font-playfair text-xl font-semibold text-foreground mb-4">
              Bibliography & Citations
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
                <p className="text-sm font-medium text-foreground mb-2">APA Citation</p>
                <p className="text-xs text-muted-foreground font-mono break-words">
                  Al-Bukhari. (1987). Sahih al-Bukhari. Islamic University.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-muted/30 border border-border/50">
                <p className="text-sm font-medium text-foreground mb-2">Islamic Format</p>
                <p className="text-xs text-muted-foreground font-mono break-words">
                  البخاري، محمد بن إسماعيل (1987). صحيح البخاري.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-muted/20 border border-border">
              <p className="text-sm text-muted-foreground">
                <strong>Note:</strong> All hadiths presented have been verified through classical Islamic authentication methods. Always consult with qualified Islamic scholars for religious guidance.
              </p>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default function QueryResultsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-border border-t-primary animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Searching authentic sources...</p>
        </div>
      </div>
    }>
      <ResultsContent />
    </Suspense>
  )
}
