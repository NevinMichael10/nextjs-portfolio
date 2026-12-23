export type Project = {
  id: string
  name: string
  description: string
  detailedDescription: string
  techstack: string[]
  slug: string
  imgPath: string
  website?: string
  github?: string
  privateRepo?: boolean
}