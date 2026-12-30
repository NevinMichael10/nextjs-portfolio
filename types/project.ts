export type Project = {
  id: string
  name: string
  description: string
  detailedDescription: string
  techstack: string[]
  slug: string
  imgPath: string
  screen: { src: string; width: number; height: number }
  website?: string
  github?: string
  privateRepo?: boolean
}