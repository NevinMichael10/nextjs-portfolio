import type { Project } from "@/types/project";
import { buttonVariants } from '@/components/ui/button'
import { ArrowUpRightIcon } from 'lucide-react'
import { GITHUB_USERNAME } from '@/lib/constants'
import { cn } from '@/lib/utils'
import Link from 'next/link'

type HeaderProps = Project

const Header = (props: HeaderProps) => {
  const { name, description, website, github } = props

  const repo = github?.split('/').pop()

  return (
    <div className='space-y-8 pt-10'>
      <div className='enter-spring flex items-center gap-3 [--enter-x:-30px]'>
        <div className='flex flex-col gap-3'>
          <h1 className='text-3xl font-bold'>{name}</h1>
          <h2 className='text-muted-foreground'>{description}</h2>
        </div>
      </div>
      <div className='enter-spring flex flex-col items-start gap-2 [--enter-x:-30px] [animation-delay:0.1s] sm:flex-row sm:gap-4'>
        {website && (
          <Link href={website || "#"} className={cn(buttonVariants(), 'group')} target="_blank" rel="noopener noreferrer">
            {"Visit Website"}
            <ArrowUpRightIcon className='ml-2 size-5 transition-transform group-hover:-rotate-12' />
          </Link>
        )}
        {github && (
          <Link href={github || "#"} className={cn(buttonVariants(), 'group')} target="_blank" rel="noopener noreferrer">
            {GITHUB_USERNAME}/{repo}
            <ArrowUpRightIcon className='ml-2 size-5 transition-transform group-hover:-rotate-12' />
          </Link>
        )}
      </div>
    </div>
  )
}
export default Header
