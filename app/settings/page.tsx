'use client'

import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Switch } from '@/components/ui/switch'
import { useState } from 'react'

export default function SettingsPage() {
  const [fontSize, setFontSize] = useState('medium')
  const [highContrast, setHighContrast] = useState(false)
  const [arabicFont, setArabicFont] = useState('amiri')

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="py-12 md:py-16 bg-gradient-to-b from-primary/5 to-accent/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-4">
              Settings
            </h1>
            <p className="text-lg text-muted-foreground">
              Customize your learning experience.
            </p>
          </div>
        </section>

        {/* Settings Content */}
        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Tabs defaultValue="display" className="w-full">
              <TabsList className="grid w-full max-w-2xl grid-cols-3">
                <TabsTrigger value="display">Display</TabsTrigger>
                <TabsTrigger value="content">Content</TabsTrigger>
                <TabsTrigger value="accessibility">Accessibility</TabsTrigger>
              </TabsList>

              {/* Display Settings */}
              <TabsContent value="display" className="space-y-6 mt-6">
                <Card className="p-6">
                  <h3 className="font-semibold text-foreground mb-4">Theme</h3>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3">
                      <input type="radio" name="theme" defaultChecked className="rounded-full" />
                      <span className="text-sm text-foreground">Light</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="theme" className="rounded-full" />
                      <span className="text-sm text-foreground">Dark</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="theme" className="rounded-full" />
                      <span className="text-sm text-foreground">Auto (System)</span>
                    </label>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="font-semibold text-foreground mb-4">Font Size</h3>
                  <div className="space-y-3">
                    {['Small', 'Medium', 'Large', 'Extra Large'].map((size, i) => (
                      <label key={size} className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="fontSize"
                          value={size.toLowerCase()}
                          checked={fontSize === size.toLowerCase()}
                          onChange={(e) => setFontSize(e.target.value)}
                          className="rounded-full"
                        />
                        <span className="text-sm text-foreground">{size}</span>
                      </label>
                    ))}
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="font-semibold text-foreground mb-4">Line Spacing</h3>
                  <div className="space-y-3">
                    {['Compact', 'Normal', 'Comfortable', 'Spacious'].map((spacing) => (
                      <label key={spacing} className="flex items-center gap-3">
                        <input type="radio" name="spacing" className="rounded-full" />
                        <span className="text-sm text-foreground">{spacing}</span>
                      </label>
                    ))}
                  </div>
                </Card>
              </TabsContent>

              {/* Content Settings */}
              <TabsContent value="content" className="space-y-6 mt-6">
                <Card className="p-6">
                  <h3 className="font-semibold text-foreground mb-4">Arabic Font</h3>
                  <select
                    value={arabicFont}
                    onChange={(e) => setArabicFont(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground"
                  >
                    <option value="amiri">Amiri</option>
                    <option value="noto-naskh">Noto Naskh Arabic</option>
                    <option value="traditional">Traditional</option>
                  </select>
                  <p className="text-xs text-muted-foreground mt-2">
                    Sample: أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ
                  </p>
                </Card>

                <Card className="p-6">
                  <h3 className="font-semibold text-foreground mb-4">Content Preferences</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-semibold text-foreground block mb-2">
                        Preferred Madhab
                      </label>
                      <select className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground">
                        <option>All Schools of Thought</option>
                        <option>Hanafi</option>
                        <option>Maliki</option>
                        <option>Shafi'i</option>
                        <option>Hanbali</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-foreground block mb-2">
                        Hadith Collections
                      </label>
                      <div className="space-y-2">
                        {['Sahih Bukhari', 'Sahih Muslim', 'At-Tirmidhi', 'Ibn Majah'].map(
                          (collection) => (
                            <label key={collection} className="flex items-center gap-2">
                              <input type="checkbox" defaultChecked className="rounded" />
                              <span className="text-sm text-foreground">{collection}</span>
                            </label>
                          )
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-foreground block mb-2">
                        Detail Level
                      </label>
                      <div className="space-y-2">
                        {['Brief', 'Standard', 'Detailed', 'Scholarly'].map((level) => (
                          <label key={level} className="flex items-center gap-2">
                            <input type="radio" name="detail" className="rounded-full" />
                            <span className="text-sm text-foreground">{level}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              {/* Accessibility Settings */}
              <TabsContent value="accessibility" className="space-y-6 mt-6">
                <Card className="p-6">
                  <h3 className="font-semibold text-foreground mb-4">Visual Accessibility</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <label className="text-sm text-foreground">High Contrast Mode</label>
                      <Switch
                        checked={highContrast}
                        onCheckedChange={setHighContrast}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm text-foreground">Reduce Motion</label>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm text-foreground">Disable Animations</label>
                      <Switch />
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="font-semibold text-foreground mb-4">Keyboard Navigation</h3>
                  <div className="flex items-center justify-between">
                    <label className="text-sm text-foreground">Enable Keyboard Navigation Hints</label>
                    <Switch defaultChecked />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Shows keyboard shortcuts when hovering over elements
                  </p>
                </Card>

                <Card className="p-6">
                  <h3 className="font-semibold text-foreground mb-4">Screen Reader Support</h3>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3">
                      <input type="radio" name="screenReader" defaultChecked className="rounded-full" />
                      <span className="text-sm text-foreground">Optimized for Screen Readers</span>
                    </label>
                    <label className="flex items-center gap-3">
                      <input type="radio" name="screenReader" className="rounded-full" />
                      <span className="text-sm text-foreground">Standard Mode</span>
                    </label>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Save Button */}
            <div className="mt-8 flex gap-4">
              <Button size="lg">
                Save Changes
              </Button>
              <Button variant="outline" size="lg">
                Reset to Defaults
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
