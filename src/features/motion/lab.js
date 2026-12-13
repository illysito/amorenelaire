import gsap from 'gsap'

const logo_1 = document.querySelectorAll('.lab-logo-img')
const logo_2 = document.querySelectorAll('.lab-logo-img.is--second')

// const contactSocials = document.querySelectorAll('.contact-socials-p')

function lab() {
  // document.querySelectorAll('input, select, textarea').forEach((el) => {
  //   el.setAttribute('autocomplete', 'off')
  // })

  // LOGO ANIMATION
  gsap.to(logo_1, {
    opacity: 0,
    duration: 0,
    repeatDelay: 0.8,
    ease: 'none',
    repeat: -1,
    yoyo: true,
  })
  gsap.to(logo_2, {
    opacity: 1,
    duration: 0,
    repeatDelay: 0.8,
    ease: 'none',
    repeat: -1,
    yoyo: true,
  })

  // contactSocials.forEach((s) => {
  //   s.addEventListener('mouseenter', () => {
  //     gsap.to(s, {
  //       x: 2,
  //       duration: 0.4,
  //     })
  //   })
  //   s.addEventListener('mouseleave', () => {
  //     gsap.to(s, {
  //       x: 0,
  //       duration: 0.4,
  //     })
  //   })
  // })
}

export default lab
