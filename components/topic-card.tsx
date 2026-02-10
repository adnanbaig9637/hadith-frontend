import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Topic } from '@/data/topics'
import {
  Heart,
  Hand,
  Moon,
  Gift,
  MapPin,
  Users,
  BookOpen,
  Award,
  Briefcase,
  Lightbulb,
} from 'lucide-react'

interface TopicCardProps {
  topic: Topic;
}

const iconMap = {
  heart: Heart,
  hands: Hand,
  moon: Moon,
  gift: Gift,
  'map-pin': MapPin,
  users: Users,
  'book-open': BookOpen,
  award: Award,
  briefcase: Briefcase,
  lightbulb: Lightbulb,
}

export default function TopicCard({ topic }: TopicCardProps) {
  const Icon = iconMap[topic.icon as keyof typeof iconMap] || Heart

  return (
    <Link href={`/topics/${topic.id}`}>
      <Card className="group overflow-hidden hover:shadow-lg transition-all cursor-pointer h-full">
        <div className="p-6">
          {/* Icon */}
          <div className="mb-4 inline-flex p-3 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg group-hover:from-primary/20 group-hover:to-accent/20 transition-colors">
            <Icon className="w-6 h-6 text-primary" />
          </div>

          {/* Arabic Title */}
          <h3 className="font-arabic text-lg font-semibold text-foreground mb-2 text-right" dir="rtl">
            {topic.arabicTitle}
          </h3>

          {/* English Title */}
          <h4 className="font-playfair text-xl font-semibold text-foreground mb-3">
            {topic.title}
          </h4>

          {/* Description */}
          <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
            {topic.description}
          </p>

          {/* Hadith Count */}
          <div className="py-3 border-t border-border">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-primary">{topic.hadithCount} Hadiths</span>
              <span className="text-xs text-muted-foreground">→</span>
            </div>
          </div>

          {/* Subtopics Preview */}
          <div className="mt-3 flex flex-wrap gap-1">
            {topic.subtopics.slice(0, 3).map((subtopic) => (
              <span key={subtopic} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                {subtopic}
              </span>
            ))}
            {topic.subtopics.length > 3 && (
              <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">
                +{topic.subtopics.length - 3}
              </span>
            )}
          </div>
        </div>
      </Card>
    </Link>
  )
}
