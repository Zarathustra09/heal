type AnimeRuntime = {
  (config: Record<string, unknown>): unknown
  stagger: (value: number) => unknown
}

export function initSaktoSpaceAnimations() {
  const anime = (window as Window & { anime?: AnimeRuntime }).anime
  const cleanups: Array<() => void> = []

  if (!anime) return () => undefined

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReducedMotion) {
    document.querySelectorAll('[data-reveal-text], [data-reveal-card]').forEach((node) => {
      const el = node as HTMLElement
      el.style.opacity = '1'
      el.style.transform = 'none'
    })
    return () => undefined
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return

        const textBlocks = entry.target.querySelectorAll<HTMLElement>('[data-reveal-text]')
        if (textBlocks.length > 0) {
          anime({
            targets: textBlocks,
            opacity: [0, 1],
            translateY: [24, 0],
            scale: [0.98, 1],
            duration: 500,
            delay: anime.stagger(60),
            easing: 'easeOutQuad',
          })
        }

        const cards = entry.target.querySelectorAll<HTMLElement>('[data-reveal-card]')
        if (cards.length > 0) {
          anime({
            targets: cards,
            opacity: [0, 1],
            translateY: [24, 0],
            scale: [0.98, 1],
            duration: 540,
            delay: anime.stagger(90),
            easing: 'easeOutQuad',
          })
        }

        revealObserver.unobserve(entry.target)
      })
    },
    { threshold: 0.2 },
  )

  document.querySelectorAll('[data-reveal-group]').forEach((el) => revealObserver.observe(el))
  cleanups.push(() => revealObserver.disconnect())

  document.querySelectorAll<HTMLElement>('[data-hover-lift]').forEach((card) => {
    const baseShadow = '0 10px 24px rgba(15, 23, 42, 0.38)'
    const raisedShadow = '0 18px 35px rgba(15, 23, 42, 0.55)'
    card.style.boxShadow = baseShadow

    const onEnter = () => {
      anime({
        targets: card,
        translateY: -6,
        boxShadow: raisedShadow,
        duration: 200,
        easing: 'easeOutQuad',
      })
    }

    const onLeave = () => {
      anime({
        targets: card,
        translateY: 0,
        boxShadow: baseShadow,
        duration: 220,
        easing: 'easeOutQuad',
      })
    }

    card.addEventListener('mouseenter', onEnter)
    card.addEventListener('mouseleave', onLeave)
    cleanups.push(() => {
      card.removeEventListener('mouseenter', onEnter)
      card.removeEventListener('mouseleave', onLeave)
    })
  })

  return () => cleanups.forEach((fn) => fn())
}
