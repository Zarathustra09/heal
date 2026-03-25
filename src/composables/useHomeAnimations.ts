type AnimeTimeline = {
  add: (config: Record<string, unknown>, offset?: string) => AnimeTimeline
}

type AnimeRuntime = {
  (config: Record<string, unknown>): unknown
  timeline: (config?: Record<string, unknown>) => AnimeTimeline
  stagger: (value: number) => unknown
}

export function initHomeAnimations() {
  const cleanups: Array<() => void> = []

  const progressBar = document.getElementById('progress-bar')
  const onScroll = () => {
    if (!progressBar) return
    const h = document.documentElement
    const denom = h.scrollHeight - h.clientHeight
    const pct = denom > 0 ? (window.scrollY / denom) * 100 : 0
    progressBar.style.width = `${pct}%`
  }

  window.addEventListener('scroll', onScroll)
  onScroll()
  cleanups.push(() => window.removeEventListener('scroll', onScroll))

  const anime = (window as Window & { anime?: AnimeRuntime }).anime

  if (!anime) {
    return () => cleanups.forEach((fn) => fn())
  }

  const timeline = anime.timeline
  const stagger = anime.stagger

  timeline({ easing: 'easeOutExpo' })
    .add({ targets: '#hero-eyebrow', opacity: [0, 1], translateY: [20, 0], duration: 600 })
    .add({ targets: '#hero-name', opacity: [0, 1], translateY: [40, 0], duration: 800 }, '-=200')
    .add({ targets: '#hero-title', opacity: [0, 1], translateY: [20, 0], duration: 600 }, '-=400')
    .add({ targets: '#hero-bio', opacity: [0, 1], translateY: [20, 0], duration: 600 }, '-=300')
    .add({ targets: '#hero-btns', opacity: [0, 1], translateY: [20, 0], duration: 500 }, '-=300')
    .add(
      {
        targets: '#hero-badges .tech-badge',
        opacity: [0, 1],
        translateY: [10, 0],
        scale: [0.85, 1],
        duration: 400,
        delay: stagger(60),
      },
      '-=200',
    )

  anime({ targets: '.orb-1', translateY: [-20, 20], duration: 6000, direction: 'alternate', loop: true, easing: 'easeInOutSine' })
  anime({ targets: '.orb-2', translateY: [15, -15], duration: 8000, direction: 'alternate', loop: true, easing: 'easeInOutSine' })
  anime({
    targets: '.orb-3',
    translateX: [-15, 15],
    translateY: [-10, 10],
    duration: 7000,
    direction: 'alternate',
    loop: true,
    easing: 'easeInOutSine',
  })

  anime({
    targets: '.float-shape',
    translateY: [-8, 8],
    rotate: [0, 10],
    duration: 3000,
    direction: 'alternate',
    loop: true,
    delay: stagger(500),
    easing: 'easeInOutSine',
  })

  anime({
    targets: '.profile-card',
    boxShadow: ['0 0 60px rgba(59,130,246,0.1)', '0 0 80px rgba(59,130,246,0.25)'],
    duration: 2500,
    direction: 'alternate',
    loop: true,
    easing: 'easeInOutSine',
  })

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          revealObserver.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1 },
  )
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el))
  cleanups.push(() => revealObserver.disconnect())

  const aboutList = document.getElementById('about-list')
  if (aboutList) {
    const aboutObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: '#about-list li',
              opacity: [0, 1],
              translateX: [-20, 0],
              duration: 500,
              delay: stagger(100),
              easing: 'easeOutExpo',
            })
            aboutObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2 },
    )
    aboutObserver.observe(aboutList)
    cleanups.push(() => aboutObserver.disconnect())
  }

  const projectsGrid = document.getElementById('projects-grid')
  if (projectsGrid) {
    const projectsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: '#projects-grid .project-card',
              opacity: [0, 1],
              translateY: [40, 0],
              scale: [0.95, 1],
              duration: 600,
              delay: stagger(100),
              easing: 'easeOutExpo',
            })
            projectsObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.05 },
    )
    projectsObserver.observe(projectsGrid)
    cleanups.push(() => projectsObserver.disconnect())
  }

  const githubGrid = document.getElementById('github-grid')
  if (githubGrid) {
    const githubObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: '#github-grid .repo-card',
              opacity: [0, 1],
              translateY: [30, 0],
              duration: 500,
              delay: stagger(80),
              easing: 'easeOutExpo',
            })
            githubObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 },
    )
    githubObserver.observe(githubGrid)
    cleanups.push(() => githubObserver.disconnect())
  }

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          anime({
            targets: entry.target.querySelectorAll('.skill-badge'),
            opacity: [0, 1],
            scale: [0.7, 1],
            duration: 400,
            delay: stagger(60),
            easing: 'easeOutBack',
          })
          skillObserver.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.2 },
  )
  document.querySelectorAll('.skill-badges').forEach((el) => skillObserver.observe(el))
  cleanups.push(() => skillObserver.disconnect())

  const projectCards = Array.from(document.querySelectorAll<HTMLElement>('.project-card'))
  projectCards.forEach((card) => {
    const onMouseEnter = () => {
      anime({
        targets: card,
        boxShadow: ['0 20px 60px rgba(59,130,246,0.15)', '0 20px 80px rgba(59,130,246,0.3)'],
        duration: 300,
        easing: 'easeOutQuad',
      })
    }
    const onMouseLeave = () => {
      anime({
        targets: card,
        boxShadow: ['0 20px 80px rgba(59,130,246,0.3)', '0 0 0px rgba(59,130,246,0)'],
        duration: 400,
        easing: 'easeOutQuad',
      })
    }

    card.addEventListener('mouseenter', onMouseEnter)
    card.addEventListener('mouseleave', onMouseLeave)
    cleanups.push(() => {
      card.removeEventListener('mouseenter', onMouseEnter)
      card.removeEventListener('mouseleave', onMouseLeave)
    })
  })

  const repoCards = Array.from(document.querySelectorAll<HTMLElement>('.repo-card'))
  repoCards.forEach((card) => {
    const onMouseEnter = () => {
      anime({ targets: card, translateY: -3, duration: 200, easing: 'easeOutQuad' })
    }
    const onMouseLeave = () => {
      anime({ targets: card, translateY: 0, duration: 250, easing: 'easeOutQuad' })
    }

    card.addEventListener('mouseenter', onMouseEnter)
    card.addEventListener('mouseleave', onMouseLeave)
    cleanups.push(() => {
      card.removeEventListener('mouseenter', onMouseEnter)
      card.removeEventListener('mouseleave', onMouseLeave)
    })
  })

  return () => cleanups.forEach((fn) => fn())
}

