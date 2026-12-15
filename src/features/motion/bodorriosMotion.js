import gsap from 'gsap'

const weddingBlocks = [...document.querySelectorAll('.wedding-block')]

function bodorriosMotion() {
  weddingBlocks.forEach((b) => {
    const txt = b.firstElementChild
    const arrow = txt.nextElementSibling.firstElementChild
    const overlay = b.lastElementChild
    b.addEventListener('mouseenter', () => {
      gsap.to(txt, {
        x: 4,
        duration: 0.6,
        ease: 'power2.inOut',
      })
      gsap.to(arrow, {
        x: -4,
        duration: 0.6,
        ease: 'power2.inOut',
      })
      gsap.to(overlay, {
        yPercent: 100,
        duration: 0.6,
        ease: 'power2.inOut',
      })
    })
    b.addEventListener('mouseleave', () => {
      gsap.to(txt, {
        x: 0,
        duration: 0.6,
        ease: 'power2.inOut',
      })
      gsap.to(arrow, {
        x: 0,
        duration: 0.6,
        ease: 'power2.inOut',
      })
      gsap.to(overlay, {
        yPercent: 0,
        duration: 0.6,
        ease: 'power2.inOut',
      })
    })
  })
}

export default bodorriosMotion
