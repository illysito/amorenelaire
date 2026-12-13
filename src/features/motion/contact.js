import gsap from 'gsap'

const logo_1 = document.querySelectorAll('.contact-bg-logo')
const logo_2 = document.querySelectorAll('.contact-bg-logo.is--second')

const contactSocials = document.querySelectorAll('.contact-socials-p')

function contact() {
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

  contactSocials.forEach((s) => {
    s.addEventListener('mouseenter', () => {
      gsap.to(s, {
        x: 2,
        duration: 0.4,
      })
    })
    s.addEventListener('mouseleave', () => {
      gsap.to(s, {
        x: 0,
        duration: 0.4,
      })
    })
  })

  const form = document.querySelector('#contact-form')
  const button = document.querySelector('#form-submit-button')

  button.addEventListener('click', (e) => {
    e.preventDefault()

    form.requestSubmit()
  })

  const wrapper = form.closest('.w-form')

  const success = wrapper.querySelector('.w-form-done')
  const error = wrapper.querySelector('.w-form-fail')

  function onSuccess() {
    console.log('Form successfully submitted!')

    gsap.to('.form-success', {
      xPercent: -112,
      opacity: 1,
      duration: 1.2,
      ease: 'expo.inOut',
      onComplete: () => {
        form.reset()
        gsap.to('.form-success', {
          delay: 2,
          xPercent: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'expo.inOut',
        })
      },
    })
  }

  function onError() {
    console.log('Submission failed!')

    gsap.to('.form-fail', {
      xPercent: -112,
      opacity: 1,
      duration: 1.2,
      ease: 'expo.inOut',
      onComplete: () => {
        gsap.to('.form-fail', {
          delay: 4,
          xPercent: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'expo.inOut',
        })
      },
    })
  }

  function observeState(el, callback) {
    const observer = new MutationObserver(() => {
      if (el.style.display === 'block') {
        el.style.display = 'none'
        callback()
      }
    })

    observer.observe(el, {
      attributes: true,
      attributeFilter: ['style'],
    })
  }

  observeState(success, onSuccess)
  observeState(error, onError)
}

export default contact
