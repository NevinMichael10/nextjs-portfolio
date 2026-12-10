'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Navbar from './navbar'
import Image from 'next/image'
import MobileNav from './mobile-nav'
import { cn } from '@/lib/utils'
import { layoutUI } from '@/lib/constants'
import { ThemeSwitcher } from './theme-switcher'

const SCROLL_THRESHOLD = 100

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY > SCROLL_THRESHOLD
      setIsScrolled(prev => (prev === scrolled ? prev : scrolled))
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'enter-slide bg-background/30 shadow-xs fixed inset-x-0 top-4 z-40 mx-auto flex h-15 max-w-5xl items-center justify-between rounded-2xl px-8 saturate-100 backdrop-blur-[10px] transition-colors [--enter-y:-100px]',
        isScrolled && 'bg-background/80'
      )}
    >
      <Link
        href='/'
        className='flex items-center justify-center gap-1'
        aria-label={"Home"}
      >
        <Image alt='' src={layoutUI.lightImagePath} width={28} height={28} aria-hidden='true' className='w-6 h-auto dark:hidden' />
        <Image alt='' src={layoutUI.darkImagePath} width={28} height={28} aria-hidden='true' className='w-6 h-auto hidden dark:block' />
      </Link>
      <div className='flex items-center gap-2'>
        <Navbar />
        <ThemeSwitcher />
        <MobileNav />
      </div>
    </header>
  )
}

export default Header