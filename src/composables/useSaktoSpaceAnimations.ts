type AnimeTimeline = {
  add: (config: Record<string, unknown>, offset?: string) => AnimeTimeline
}

type AnimeRuntime = {
  (config: Record<string, unknown>): unknown
  timeline: (config?: Record<string, unknown>) => AnimeTimeline
  stagger: (value: number) => unknown
}

const clamp = (value: number) => Math.min(1, Math.max(0, value))

export function initSaktoSpaceAnimations() {
  const anime = (window as Window & { anime?: AnimeRuntime }).anime
  const cleanups: Array<() => void> = []

  if (!anime) return () => undefined

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) {
    document.querySelectorAll('[data-animated]').forEach((node) => {
      const el = node as HTMLElement
      el.style.opacity = '1'
      el.style.transform = 'none'
      el.style.clipPath = 'inset(0% 0% 0% 0%)'
    })
    return () => undefined
  }

  anime
    .timeline({ easing: 'easeOutExpo' })
    .add({ targets: '[data-hero-layer="bg"]', opacity: [0, 1], scale: [1.08, 1], duration: 700 })
    .add({ targets: '[data-hero-layer="frame"]', opacity: [0, 1], translateY: [22, 0], duration: 550 }, '-=420')
    .add({ targets: '[data-hero-layer="image"]', opacity: [0, 1], scale: [1.12, 1], duration: 620 }, '-=420')
    .add({ targets: '[data-hero-layer="text"]', opacity: [0, 1], translateY: [28, 0], duration: 550 }, '-=340')
    .add({ targets: '[data-hero-layer="accent"]', opacity: [0, 1], translateY: [16, 0], duration: 420, delay: anime.stagger(90) }, '-=260')

  anime({
    targets: '[data-float="left"]',
    translateY: [-18, 16],
    duration: 6000,
    direction: 'alternate',
    loop: true,
    easing: 'easeInOutSine',
  })

  anime({
    targets: '[data-float="right"]',
    translateX: [-16, 18],
    duration: 6800,
    direction: 'alternate',
    loop: true,
    easing: 'easeInOutSine',
  })

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return

        anime({
          targets: entry.target,
          opacity: [0, 1],
          translateY: [40, 0],
          duration: 700,
          easing: 'easeOutExpo',
        })

        const layered = entry.target.querySelectorAll('[data-layered]')
        if (layered.length > 0) {
          anime({
            targets: layered,
            opacity: [0, 1],
            translateY: [24, 0],
            scale: [0.98, 1],
            duration: 520,
            delay: anime.stagger(95),
            easing: 'easeOutCubic',
          })
        }

        revealObserver.unobserve(entry.target)
      })
    },
    { threshold: 0.18 },
  )

  document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el))
  cleanups.push(() => revealObserver.disconnect())

  const wipeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        anime({
          targets: entry.target,
          clipPath: ['inset(0% 0% 100% 0%)', 'inset(0% 0% 0% 0%)'],
          opacity: [0.8, 1],
          duration: 760,
          easing: 'easeOutQuart',
        })
        wipeObserver.unobserve(entry.target)
      })
    },
    { threshold: 0.16 },
  )

  document.querySelectorAll('[data-wipe]').forEach((el) => wipeObserver.observe(el))
  cleanups.push(() => wipeObserver.disconnect())

  const onScroll = () => {
    window.requestAnimationFrame(() => {
      const viewportH = window.innerHeight

      document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        const speed = Number(el.dataset.speed ?? '14')
        const rect = el.getBoundingClientRect()
        const centerOffset = rect.top + rect.height / 2 - viewportH / 2
        const progress = clamp(centerOffset / (viewportH * 0.9))
        const y = progress * speed * -1
        el.style.transform = `translate3d(0, ${y}px, 0)`
      })
    })
  }

  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  cleanups.push(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  })

  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
    const onMove = (event: MouseEvent) => {
      const rect = card.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width
      const y = (event.clientY - rect.top) / rect.height
      const rotateY = (x - 0.5) * 8
      const rotateX = (0.5 - y) * 8

      anime({
        targets: card,
        rotateX,
        rotateY,
        scale: 1.015,
        duration: 180,
        easing: 'easeOutQuad',
      })
    }

    const onLeave = () => {
      anime({
        targets: card,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        duration: 240,
        easing: 'easeOutQuad',
      })
    }

    card.addEventListener('mousemove', onMove)
    card.addEventListener('mouseleave', onLeave)
    cleanups.push(() => {
      card.removeEventListener('mousemove', onMove)
      card.removeEventListener('mouseleave', onLeave)
    })
  })

  document.querySelectorAll<HTMLElement>('[data-carousel-image]').forEach((image) => {
    const onEnter = () => {
      anime({
        targets: image,
        scale: 1.04,
        duration: 260,
        easing: 'easeOutQuad',
      })
    }

    const onLeave = () => {
      anime({
        targets: image,
        scale: 1,
        duration: 260,
        easing: 'easeOutQuad',
      })
    }

    image.addEventListener('mouseenter', onEnter)
    image.addEventListener('mouseleave', onLeave)
    cleanups.push(() => {
      image.removeEventListener('mouseenter', onEnter)
      image.removeEventListener('mouseleave', onLeave)
    })
  })

  onScroll()
  return () => cleanups.forEach((fn) => fn())
}
