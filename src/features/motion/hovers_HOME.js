import gsap from 'gsap'

const valueWrappers = [...document.querySelectorAll('.value-wrapper')]
const arrows = [...document.querySelectorAll('.arrow-link')]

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
}

export default hovers
