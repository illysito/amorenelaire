import gsap from 'gsap'

const logo_1 = document.querySelectorAll('.logo-img')
const logo_2 = document.querySelectorAll('.logo-img.is--second')

const frame_1 = document.querySelector('.frame-img')
const frame_2 = document.querySelector('.frame-img.is--second')
const frame_3 = document.querySelector('.frame-img.is--third')

function logoMotion() {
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

  // FRAME ANIMATION
  const frameTL = gsap.timeline({ repeat: -1 })
  frameTL
    .set(frame_1, { opacity: 1 })
    .set(frame_1, { opacity: 0 }, '+=0.8')
    .set(frame_2, { opacity: 1 })
    .set(frame_2, { opacity: 0 }, '+=0.8')
    .set(frame_3, { opacity: 1 })
    .set(frame_3, { opacity: 0 }, '+=0.8')
}

export default logoMotion
