import gsap from 'gsap'

const valueWrappers = [...document.querySelectorAll('.value-wrapper')]

function hovers() {
  valueWrappers.forEach((w) => {
    const valueH = w.firstElementChild
    w.addEventListener('mouseenter', () => {
      gsap.to(valueH, {
        x: 12,
        duration: 0.4,
      })
    })
    w.addEventListener('mouseleave', () => {
      gsap.to(valueH, {
        x: 0,
        duration: 0.4,
      })
    })
  })
}

export default hovers
