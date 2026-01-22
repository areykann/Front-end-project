import Link from "next/link"
import type { ReactNode } from "react"

interface CollectionCardProps {
  slug: string
  icon: ReactNode
  title: string
  description: string
}

export function CollectionCard({ slug, icon, title, description }: CollectionCardProps) {
  return (
    <Link href={`/koleksiyonlar/${slug}`}>
      <div className="bg-card rounded-xl shadow hover:shadow-lg hover:scale-105 transition-all duration-300 p-6 text-center cursor-pointer group">
        <div className="flex justify-center mb-4 text-primary group-hover:text-accent transition-colors">{icon}</div>
        <h3 className="font-semibold text-lg text-card-foreground">{title}</h3>
        <p className="text-sm text-muted-foreground mt-2">{description}</p>
      </div>
    </Link>
  )
}
