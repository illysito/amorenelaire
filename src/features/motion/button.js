import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'

let black = '#302f2f'
let green = '#e7fe53'
let pink = '#ffd1d3'
let white = '#fffde9'

let buttonColor = null
let buttonActiveColor = null
let buttonTextColor = null
let buttonTextActiveColor = null

function button() {
  const buttons = [...document.querySelectorAll('.cta-button')]

  function chooseButtonColors() {
    if (document.body.classList.contains('body__contact')) {
      buttonColor = white
      buttonActiveColor = green
      buttonTextColor = black
      buttonTextActiveColor = black
    } else if (document.body.classList.contains('body__lab')) {
      buttonColor = black
      buttonActiveColor = white
      buttonTextColor = white
      buttonTextActiveColor = black
    } else {
      buttonColor = green
      buttonActiveColor = pink
      buttonTextColor = black
      buttonTextActiveColor = black
    }
  }
  chooseButtonColors()

  buttons.forEach((b) => {
    const text = b.firstElementChild
    const arrow = b.lastElementChild
    const split = new SplitText(text, {
      type: 'chars',
      charsClass: 'char',
    })

    b.addEventListener('mouseenter', () => {
      const tl = gsap.timeline()

      gsap.to(b, {
        backgroundColor: buttonActiveColor,
        duration: 0.32,
        ease: 'power2.out',
      })

      gsap.to(arrow, {
        color: buttonTextActiveColor,
        opacity: 1,
        width: 'auto',
        marginLeft: 12,
        duration: 0.32,
        ease: 'power2.out',
      })

      tl.to(split.chars, {
        color: buttonTextActiveColor,
        y: -3,
        duration: 0.16,
        ease: 'linear',
        stagger: 0.02,
      })

      tl.to(
        split.chars,
        {
          y: 0,
          duration: 0.16,
          ease: 'linear',
          stagger: 0.02,
        },
        0.1 // start the "down" wave 0.1s after the timeline begins
      )
    })

    b.addEventListener('mouseleave', () => {
      const tl = gsap.timeline()

      gsap.to(b, {
        backgroundColor: buttonColor,
        duration: 0.32,
        ease: 'power2.out',
      })

      gsap.to(arrow, {
        color: buttonTextColor,
        opacity: 0,
        width: 0,
        marginLeft: 0,
        duration: 0.32,
        ease: 'power2.out',
      })

      tl.to(split.chars, {
        color: buttonTextColor,
        y: -3,
        duration: 0.16,
        ease: 'linear',
        stagger: 0.02,
      })

      tl.to(
        split.chars,
        {
          y: 0,
          duration: 0.16,
          ease: 'linear',
          stagger: 0.02,
        },
        0.1 // start the "down" wave 0.1s after the timeline begins
      )
    })

    b.addEventListener('click', () => {
      gsap.to(b, {
        scale: 0.98,
        duration: 0.2,
        ease: 'power2.out',
        onComplete: () => {
          gsap.to(b, {
            scale: 1,
            duration: 0.2,
            ease: 'power2.out',
          })
        },
      })
    })
  })
}

export default button
