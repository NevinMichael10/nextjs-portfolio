'use client'

import type { Globe } from 'cobe'

import { useCallback, useEffect, useRef, useState } from 'react'

import { introText } from '@/lib/constants'
import { Badge } from '../ui/badge'

const MARKERS = [{ id: 'kochi', location: introText.coordinates, size: 0.045 }]
const ORANGE: [number, number, number] = [1, 0.34, 0.11]

function toDegrees(value: number) {
  const minutes = Math.round(Math.abs(value) * 60)
  return `${Math.floor(minutes / 60)}°${String(minutes % 60).padStart(2, '0')}′`
}

function getThemeOptions(isDark: boolean) {
  return {
    dark: isDark ? 1 : 0,
    diffuse: isDark ? 2 : 1.5,
    mapBrightness: isDark ? 2 : 1.5,
    baseColor: isDark ? ([0.8, 0.8, 0.8] as [number, number, number]) : ([1, 1, 1] as [number, number, number]),
    markerColor: ORANGE,
    glowColor: isDark
      ? ([0.5, 0.5, 0.5] as [number, number, number])
      : ([0.94, 0.93, 0.91] as [number, number, number]),
  }
}

function getDevicePixelRatio() {
  return Math.min(window.devicePixelRatio || 1, window.innerWidth < 640 ? 1.8 : 2)
}

export function LocationCard() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const globeRef = useRef<Globe | null>(null)
  const [ready, setReady] = useState(false)
  const pointerInteractingRef = useRef<{ x: number; y: number } | null>(null)
  const dragOffsetRef = useRef({ phi: 0 })
  const phiOffsetRef = useRef(3.35)
  const frameRef = useRef(0)

  const scheduleRender = useCallback(() => {
    if (frameRef.current) return
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0
      globeRef.current?.update({
        phi: phiOffsetRef.current + dragOffsetRef.current.phi,
      })
    })
  }, [])

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    pointerInteractingRef.current = { x: e.clientX, y: e.clientY }
    if (canvasRef.current) canvasRef.current.style.cursor = 'grabbing'
  }, [])

  useEffect(() => {
    function handlePointerMove(e: PointerEvent) {
      if (pointerInteractingRef.current !== null) {
        const deltaX = e.clientX - pointerInteractingRef.current.x
        dragOffsetRef.current = { phi: deltaX / 300 }
        scheduleRender()
      }
    }

    function handlePointerUp() {
      if (pointerInteractingRef.current !== null) {
        phiOffsetRef.current += dragOffsetRef.current.phi
        dragOffsetRef.current = { phi: 0 }
        scheduleRender()
      }
      pointerInteractingRef.current = null
      if (canvasRef.current) canvasRef.current.style.cursor = 'grab'
    }

    globalThis.addEventListener('pointermove', handlePointerMove, { passive: true })
    globalThis.addEventListener('pointerup', handlePointerUp, { passive: true })

    return () => {
      globalThis.removeEventListener('pointermove', handlePointerMove)
      globalThis.removeEventListener('pointerup', handlePointerUp)
    }
  }, [scheduleRender])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let cancelled = false
    let resizeObserver: ResizeObserver | null = null
    let fadeInId = 0
    let idleId: number | null = null
    let timeoutId: ReturnType<typeof setTimeout> | null = null

    const MIN_WAIT_MS = 800
    const mountedAt = performance.now()

    function whenReady(callback: () => void) {
      const animations = typeof document.getAnimations === 'function' ? document.getAnimations() : []
      const entranceAnimations = animations
        .filter((animation) => {
          const iterations = animation.effect?.getComputedTiming().iterations ?? 1
          return iterations !== Infinity && animation.playState !== 'finished'
        })
        .map((animation) => animation.finished.catch(() => undefined))

      const minimumWait = new Promise<void>((resolve) => {
        timeoutId = setTimeout(resolve, Math.max(0, MIN_WAIT_MS - (performance.now() - mountedAt)))
      })

      void Promise.all([...entranceAnimations, minimumWait]).then(() => {
        if (cancelled) return
        if ('requestIdleCallback' in window) {
          idleId = window.requestIdleCallback(callback, { timeout: 2000 })
        } else {
          timeoutId = setTimeout(callback, 200)
        }
      })
    }

    async function initGlobe(target: HTMLCanvasElement) {
      const { default: createGlobe } = await import('cobe')
      if (cancelled) return

      const width = target.offsetWidth
      const isDark = document.documentElement.classList.contains('dark')

      globeRef.current = createGlobe(target, {
        devicePixelRatio: getDevicePixelRatio(),
        width,
        height: width,
        phi: phiOffsetRef.current,
        theta: -0.10,
        mapSamples: 16_000, // 16,000 is a great balance for performance and visuals
        markerElevation: 0.01,
        markers: MARKERS,
        ...getThemeOptions(isDark),
      })

      let currentWidth = width
      resizeObserver = new ResizeObserver((entries) => {
        const entry = entries[0]
        if (!entry) return

        const nextWidth = Math.round(entry.contentRect.width)
        if (nextWidth === currentWidth) return
        currentWidth = nextWidth

        globeRef.current?.update({
          devicePixelRatio: getDevicePixelRatio(),
          width: nextWidth,
          height: nextWidth,
        })
      })
      resizeObserver.observe(target)

      fadeInId = requestAnimationFrame(() => {
        setReady(true)
      })
    }

    // Start loading shortly before the card scrolls into view.
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        intersectionObserver.disconnect()
        whenReady(() => void initGlobe(canvas))
      },
      { rootMargin: '200px 0px' }
    )
    intersectionObserver.observe(canvas)

    return () => {
      cancelled = true
      if (idleId !== null) window.cancelIdleCallback(idleId)
      if (timeoutId !== null) clearTimeout(timeoutId)
      cancelAnimationFrame(fadeInId)
      cancelAnimationFrame(frameRef.current)
      frameRef.current = 0
      intersectionObserver.disconnect()
      resizeObserver?.disconnect()
      globeRef.current?.destroy()
      globeRef.current = null
    }
  }, [])

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const isDark = document.documentElement.classList.contains('dark')
      globeRef.current?.update(getThemeOptions(isDark))
    })

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    return () => {
      observer.disconnect()
    }
  }, [])

  const [latitude, longitude] = introText.coordinates

  return (
    <figure className='mx-auto w-full max-w-92'>
      <div className='relative aspect-square select-none'>
        <canvas
          ref={canvasRef}
          aria-hidden='true'
          onPointerDown={handlePointerDown}
          data-ready={ready}
          className='aspect-square size-full cursor-grab touch-pan-y opacity-0 transition-opacity duration-500 data-[ready=true]:opacity-100'
        />
        {MARKERS.map((m) => (
          <div
            key={m.id}
            className='pointer-events-none absolute bottom-[anchor(top)] left-[anchor(center)] -translate-x-1/2 -translate-y-2 transition-[opacity,filter]'
            style={{
              positionAnchor: `--cobe-${m.id}`,
              opacity: `var(--cobe-visible-${m.id}, 0)`,
              filter: `blur(calc((1 - var(--cobe-visible-${m.id}, 0)) * 8px))`,
            }}
          >
            <Badge className='rounded-md'>{introText.city}</Badge>
          </div>
        ))}
      </div>
      <figcaption className='mt-4 flex justify-between gap-2 font-mono text-[.84rem] tracking-label text-muted-foreground'>
        <span>India</span>
        <span>
          {toDegrees(latitude)} N &nbsp; {toDegrees(longitude)} E
        </span>
      </figcaption>
    </figure>
  )
}
