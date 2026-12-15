import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/src/all'

gsap.registerPlugin(ScrollTrigger)

const heroLines = [...document.querySelectorAll('.claim-h')]
const heroMeta = document.querySelector('.hero-metadata')
const heroSection = document.querySelector('.hero__section')

// const miniClaimLines = [...document.querySelectorAll('.hero-p')]

const claimLines = [...document.querySelectorAll('.claim-h-2')]
const claimLinesDesc = [...document.querySelectorAll('.hero-p')]
const claimSection = document.querySelector('.claim__section')

const valueHeadings = document.querySelectorAll('.value-h')
const valueLines = document.querySelectorAll('.separator-line')
const valueArrows = document.querySelectorAll('.arrow-link')

const metaPs = document.querySelectorAll('.meta-p')

// const imageWrappers = [
//   ...document.querySelectorAll('.content-img-wrapper.is--gallery'),
// ]
const gallerySection = document.querySelector('.gallery__section')
const valueSection = document.querySelector('.value__section')

const ctaHeading = document.querySelector('.cta-heading')
const ctaPs = document.querySelectorAll('.cta-p')

const categoryPs = [...document.querySelectorAll('.category-p')]
const categoryHs = [...document.querySelectorAll('.category-h')]
const footer = document.querySelector('.footer__section')

const hamburgerLines = [...document.querySelectorAll('.line')]
const logoWrappers = [...document.querySelectorAll('.logo-wrapper')]

const buttons = [...document.querySelectorAll('.cta-button')]

function scroll_hero() {
  // HERO CLAIM
  heroLines.forEach((line) => {
    gsap.to(line, {
      yPercent: 100,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: heroSection,
        start: 'bottom 99%',
        end: 'bottom 60%',
        scrub: 1.2,
        // markers: true,
      },
    })
  })
  gsap.to(heroMeta, {
    yPercent: 100,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: heroSection,
      start: 'bottom 99%',
      end: 'bottom 60%',
      scrub: 1.2,
      // markers: true,
    },
  })

  // CLAIM TEXT
  claimLinesDesc.forEach((line) => {
    gsap.to(line, {
      yPercent: -100,
      ease: 'power2.out',
      duration: 1.6,
      scrollTrigger: {
        trigger: claimSection,
        start: 'top 36%',
        // scrub: 1.2,
        // markers: true,
      },
    })
  })
  claimLines.forEach((line) => {
    gsap.to(line, {
      yPercent: -100,
      ease: 'power3.out',
      duration: 1.6,
      scrollTrigger: {
        trigger: claimSection,
        start: 'top 60%',
        // end: 'bottom 60%',
        // scrub: 1.2,
        // markers: true,
      },
    })
  })

  // SERVICES
  valueHeadings.forEach((line) => {
    gsap.to(line, {
      yPercent: -100,
      ease: 'power3.out',
      duration: 1.6,
      scrollTrigger: {
        trigger: line,
        start: 'top 92%',
        // end: 'bottom 60%',
        // scrub: 1.2,
        // markers: true,
      },
    })
  })
  valueLines.forEach((line) => {
    gsap.to(line, {
      width: '100%',
      ease: 'power3.inOut',
      duration: 1.6,
      scrollTrigger: {
        trigger: line,
        start: 'top 92%',
        // end: 'bottom 60%',
        // scrub: 1.2,
        // markers: true,
      },
    })
  })
  valueArrows.forEach((a) => {
    gsap.set(a, {
      opacity: 0,
    })
    gsap.to(a, {
      opacity: 1,
      ease: 'linear',
      duration: 1.6,
      scrollTrigger: {
        trigger: a,
        start: 'top 92%',
        // end: 'bottom 60%',
        // scrub: 1.2,
        // markers: true,
      },
    })
  })

  // META
  metaPs.forEach((p) => {
    gsap.to(p, {
      yPercent: -100,
      ease: 'power3.out',
      duration: 1.6,
      scrollTrigger: {
        trigger: p,
        start: 'top 92%',
        // end: 'bottom 60%',
        // scrub: 1.2,
        // markers: true,
      },
    })
  })

  // CTA
  gsap.set(ctaHeading, {
    opacity: 0,
  })
  gsap.to(ctaHeading, {
    opacity: 1,
    ease: 'linear',
    duration: 1.6,
    scrollTrigger: {
      trigger: ctaHeading,
      start: 'top 80%',
    },
  })

  ctaPs.forEach((p) => {
    gsap.set(p, {
      yPercent: 100,
    })
    gsap.to(p, {
      yPercent: 0,
      ease: 'power3.out',
      duration: 1.6,
      scrollTrigger: {
        trigger: p,
        start: 'top 80%',
      },
    })
  })

  // FOOTER
  categoryHs.forEach((h) => {
    gsap.set(h, {
      opacity: 0,
    })
    gsap.to(h, {
      opacity: 1,
      ease: 'power3.out',
      duration: 1.6,
      scrollTrigger: {
        trigger: footer,
        start: 'top 80%',
      },
    })
  })
  categoryPs.forEach((p) => {
    gsap.set(p, {
      yPercent: 100,
    })
    gsap.to(p, {
      yPercent: 0,
      ease: 'power3.out',
      duration: 1.6,
      scrollTrigger: {
        trigger: footer,
        start: 'top 80%',
      },
    })
  })

  // GALLERY PARALLAX
  // imageWrappers.forEach((w) => {
  //   const offset = -40 * Math.random()
  //   gsap.to(w, {
  //     yPercent: offset,
  //     ease: 'none',
  //     scrollTrigger: {
  //       trigger: w,
  //       start: 'top 99%',
  //       end: 'bottom top',
  //       scrub: true,
  //       // markers: true,
  //     },
  //   })
  // })

  // MENU COLOR ADAPTATION
  gsap.to(hamburgerLines, {
    backgroundColor: '#302f2f',
    ease: 'power2.inOut',
    scrollTrigger: {
      trigger: heroSection,
      start: 'bottom 32%',
      end: 'bottom 20%',
      scrub: 1.2,
      // markers: true,
    },
  })

  gsap.to(logoWrappers[0], {
    opacity: 0,
    ease: 'power2.inOut',
    scrollTrigger: {
      trigger: heroSection,
      start: 'bottom 32%',
      end: 'bottom 20%',
      scrub: 1.2,
      // markers: true,
    },
  })
  gsap.to(logoWrappers[1], {
    opacity: 1,
    ease: 'power2.inOut',
    scrollTrigger: {
      trigger: heroSection,
      start: 'bottom 32%',
      end: 'bottom 20%',
      scrub: 1.2,
      // markers: true,
    },
  })

  // BODY COLOR CHANGE
  // gsap.to(document.body, {
  //   backgroundColor: '#ffd1d3',
  //   ease: 'power2.inOut',
  //   scrollTrigger: {
  //     trigger: gallerySection,
  //     start: 'top 99%',
  //     end: 'top 12%',
  //     scrub: true,
  //     // markers: true,
  //   },
  // })

  // gsap.to(document.body, {
  //   backgroundColor: '#fffde9',
  //   ease: 'power2.inOut',
  //   scrollTrigger: {
  //     trigger: valueSection,
  //     start: 'top 99%',
  //     end: 'top 12%',
  //     scrub: true,
  //     // markers: true,
  //   },
  // })

  function bodyColorTransition() {
    const vh = window.innerHeight

    const galleryTop =
      gallerySection.getBoundingClientRect().top + window.scrollY

    const valueTop = valueSection.getBoundingClientRect().top + window.scrollY

    const start = galleryTop - vh * 0.99
    const duration = vh * 0.87
    const secondStart = valueTop - vh * 0.99

    const tl = gsap.timeline({
      defaults: {
        ease: 'none',
      },
      scrollTrigger: {
        start: start,
        end: secondStart + duration,
        scrub: 1,
      },
    })

    tl.fromTo(
      document.body,
      {
        backgroundColor: '#fffde9',
      },
      {
        backgroundColor: '#ffd1d3',
        // backgroundColor: '#302f2f',
        duration: duration,
      },
      0
    )

    tl.to(
      document.body,
      {
        backgroundColor: '#fffde9',
        duration: duration,
      },
      secondStart - start
    )
  }
  bodyColorTransition()

  // BUTTONS
  buttons.forEach((b, index) => {
    if (index == 0) {
      gsap.to(b, {
        opacity: 0,
        duration: 1.6,
        scrollTrigger: {
          trigger: b,
          start: 'top 80%',
          end: 'top 60%',
          scrub: true,
        },
      })
    } else {
      gsap.set(b, {
        opacity: 0,
      })
      gsap.to(b, {
        opacity: 1,
        duration: 1.6,
        scrollTrigger: {
          trigger: b,
          start: 'top 92%',
          end: 'top 60%',
        },
      })
    }
  })
}

export default scroll_hero
