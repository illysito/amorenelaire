import gsap from 'gsap'

const valueWrappers = [...document.querySelectorAll('.value-wrapper')]
const arrows = [...document.querySelectorAll('.arrow-link')]
const categoryPs = [...document.querySelectorAll('.category-p')]
const signatureLinks = [...document.querySelectorAll('.signature-link')]

gsap.set(arrows, {
  rotate: 45,
})

// let black = '#302f2f'
// let green = '#e7fe53'
// let transparent = '#00000000'
// let pink = '#ffd1d3'

function hovers() {
  valueWrappers.forEach((w) => {
    const valueH = w.firstElementChild
    const arrow = w.querySelector('.arrow-link')
    w.addEventListener('mouseenter', () => {
      gsap.to(valueH, {
        x: 12,
        duration: 0.4,
      })
      gsap.to(arrow, {
        rotate: 0,
        duration: 0.4,
      })
      // gsap.to(w, {
      //   backgroundColor: green,
      //   duration: 0.4,
      // })
    })
    w.addEventListener('mouseleave', () => {
      gsap.to(valueH, {
        x: 0,
        duration: 0.4,
      })
      gsap.to(arrow, {
        rotate: 45,
        duration: 0.4,
      })
      // gsap.to(w, {
      //   backgroundColor: transparent,
      //   duration: 0.4,
      // })
    })
  })
  categoryPs.forEach((p) => {
    const wr = p.parentElement
    p.addEventListener('mouseenter', () => {
      gsap.to(wr, {
        opacity: 0.8,
        x: 4,
        duration: 0.4,
      })
    })
    p.addEventListener('mouseleave', () => {
      gsap.to(wr, {
        opacity: 1,
        x: 0,
        duration: 0.4,
      })
    })
  })
  signatureLinks.forEach((l) => {
    l.addEventListener('mouseenter', () => {
      gsap.to(l, {
        opacity: 0.4,
        // x: 4,
        duration: 0.2,
      })
    })
    l.addEventListener('mouseleave', () => {
      gsap.to(l, {
        opacity: 1,
        // x: 0,
        duration: 0.2,
      })
    })
  })
}

export default hovers
