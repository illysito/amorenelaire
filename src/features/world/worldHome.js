import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/src/all'
import * as THREE from 'three'

import frag from './shaders/homeFrag'
import vert from './shaders/vertexShader'

const canvas = document.getElementById('three-canvas')
const wrapper = document.querySelector('.canvas')
const dpr = Math.min(window.devicePixelRatio || 1, 2)
const mousetrack = document.querySelector('.mousetrack-container')
const mousetrackPs = mousetrack.querySelectorAll('.mousetrack-p')
const valueWrappers = [...document.querySelectorAll('.value-wrapper')]

gsap.registerPlugin(ScrollTrigger)

function githubToJsDelivr(permalink) {
  return permalink
    .replace('github.com', 'cdn.jsdelivr.net/gh')
    .replace('/blob/', '@')
}

export default class WorldHome {
  constructor() {
    this.lastTime = performance.now()
    this.frameCount = 0

    this.time = 0
    this.scrollValue = 0
    this.mouseX = 0
    this.mouseY = 0
    this.targetGlobalMouseX = 0
    this.targetGlobalMouseY = 0
    this.targetMouseX = 0
    this.targetMouseY = 0
    this.lerpFactor = 0.05
    this.isScrolling = false
    this.isResizing = false

    // sizes
    this.w = canvas.clientWidth
    this.h = canvas.clientHeight

    // scene
    this.scene = new THREE.Scene()

    // camera
    this.fov = 45
    this.camera = new THREE.PerspectiveCamera(
      this.fov,
      this.w / this.h,
      100,
      2000
    )
    this.camera.position.z = 600
    this.updateCamera()

    // images
    this.domImageWrappers = [
      ...document.querySelectorAll('.content-img-wrapper'),
    ]
    this.domImageWrappers.forEach((w) => {
      gsap.set(w, {
        opacity: 0,
      })
    })

    this.serviceActiveIndex = 0
    this.serviceTexturesGlobal = []

    // renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      // antialias: true,
      alpha: true,
    })
    this.renderer.setSize(this.w, this.h)
    this.renderer.setPixelRatio(dpr)
    this.renderer.setClearColor(0x000000, 0)

    this.resize()
    this.init()
  }

  lerp(start, end, t) {
    return start + (end - start) * t
  }

  async init() {
    // await this.loadTextures()
    // await this.addImages()
    // await this.addPlane()
    // this.setupObserver()
    // this.setImagePositions()
    // this.addObjects()
    this.render()
    this.resize()
    // this.gsap()

    setTimeout(async () => {
      await this.addImages()
      // this.setupObserver()
      this.setImagePositions()
      this.resize()
      this.setupListeners()
    }, 1000) // tweak: 300–1500ms depending on feel
  }

  //#region OBSERVER
  setupObserver() {
    this.io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const item = entry.target.__threeItem
          item.isVisible = entry.isIntersecting
          item.mesh.visible = entry.isIntersecting

          // optional: if it just became visible, you can force a one-time rect update
          if (entry.isIntersecting) {
            item.needsRect = true
            const dly = 0.2 * Math.random()
            // IMAGE LIQUID REVEAL
            gsap.to(item.mesh.material.uniforms.u_scroll, {
              delay: 0.2 + dly,
              value: 2.0,
              duration: 1.2,
              ease: 'power2.inOut',
            })
          }
        }
      },
      {
        root: null,
        rootMargin: '20px', // pre-activate before it appears
        threshold: 0,
      }
    )

    this.imageStore.forEach((item) => {
      item.img.__threeItem = item
      this.io.observe(item.img)
    })
  }
  //#endregion

  setupListeners() {
    let scrollTimeout
    let resizeTimeout
    // window.addEventListener('resize', this.resize.bind(this))
    window.addEventListener('resize', () => {
      this.resize()
      this.isResizing = true

      clearTimeout(resizeTimeout)

      resizeTimeout = setTimeout(() => {
        this.isResizing = false
        // run heavy resize logic once
      }, 100) // adjust if needed
    })

    window.addEventListener(
      'scroll',
      () => {
        this.isScrolling = true

        clearTimeout(scrollTimeout)

        this.scrollValue = window.scrollY * 0.0005

        scrollTimeout = setTimeout(() => {
          this.isScrolling = false
        }, 100) // 100ms after last scroll event = stopped
      },
      { passive: true }
    )

    window.addEventListener('mousemove', (e) => {
      this.targetGlobalMouseX = e.clientX
      this.targetGlobalMouseY = e.pageY
    })

    this.domImageWrappers.forEach((w, index) => {
      const item = this.imageStore[index]

      w.addEventListener('mousemove', (e) => {
        if (index == 1 || index == this.imageStore.length - 6) return
        const rect = w.getBoundingClientRect()

        item.targetMouseX = (e.clientX - rect.left) / rect.width
        item.targetMouseY = 1.0 - (e.clientY - rect.top) / rect.height
      })

      w.addEventListener('mouseenter', () => {
        gsap.killTweensOf(item, 'warpFactor')

        // Claim & Services
        if (index == 1 || index == this.imageStore.length - 6) {
          gsap.to(item, {
            warpFactor: 0.106,
            duration: 1.2,
            ease: 'power2.inOut',
          })
          // All other canvases
        } else {
          gsap.to(item, {
            warpFactor: 0.108,
            duration: 1.2,
            ease: 'power2.inOut',
            onComplete: () => {
              // If they're still hovering, slowly consume the image TESTIMONIALS
              if (
                index == this.imageStore.length - 2 ||
                index == this.imageStore.length - 3 ||
                index == this.imageStore.length - 4 ||
                index == this.imageStore.length - 5
              ) {
                gsap.to(item, {
                  delay: 0.4,
                  warpFactor: 1,
                  duration: 1.2,
                  ease: 'power3.inOut',
                })
              } else {
                console.log('nothing on complete!')
              }
            },
          })
        }

        if (
          index != 0 &&
          index != 1 &&
          index != this.imageStore.length - 1 &&
          index != this.imageStore.length - 6 &&
          index != this.imageStore.length - 5 &&
          index != this.imageStore.length - 4 &&
          index != this.imageStore.length - 3 &&
          index != this.imageStore.length - 2
        ) {
          gsap.to(mousetrackPs, {
            delay: 0.8,
            yPercent: -100,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.inOut',
          })
        }
      })

      w.addEventListener('mouseleave', () => {
        gsap.killTweensOf(item, 'warpFactor')
        gsap.killTweensOf(mousetrackPs)

        if (index == 1 || index == this.imageStore.length - 6) {
          gsap.to(item, {
            warpFactor: 0.1,
            duration: 1.2,
            ease: 'power2.inOut',
          })
        } else {
          gsap.to(item, {
            warpFactor: 0,
            duration: 1.2,
            ease: 'power2.inOut',
          })
        }

        gsap.to(mousetrackPs, {
          opacity: 0,
          yPercent: 0,
          duration: 0.1,
          ease: 'none',
        })
      })
    })

    valueWrappers.forEach((w, index) => {
      w.addEventListener('mouseenter', () => {
        this.serviceActiveIndex = index
        console.log(index)
      })
    })

    // const claimSection = document.querySelector('.claim__section')
    // if (this.imageStore) {
    //   gsap.to(this.imageStore[1], {
    //     warpFactor: 0.108,
    //     scrollTrigger: {
    //       trigger: claimSection,
    //       start: 'top bottom',
    //       end: 'top top',
    //       markers: true,
    //     },
    //   })
    // }
  }

  resize() {
    this.w = wrapper.clientWidth
    this.h = wrapper.clientHeight
    this.renderer.setPixelRatio(dpr)
    const pr = this.renderer.getPixelRatio()

    // update canvas resolutions (only need it for the big one, the others are always squares)
    if (this.mainMesh) {
      this.mainMesh.material.uniforms.u_resolution.value.set(
        this.w * pr,
        this.h * pr
      )
      this.mainMesh.scale.set(this.w, this.h, 1)
    }

    if (this.imageStore) {
      this.imageStore.forEach((item) => {
        const rect = item.img.getBoundingClientRect()
        item.mesh.material.uniforms.u_resolution.value.set(
          rect.width * pr,
          rect.height * pr
        )
        // console.log('res:', item.mesh.material.uniforms.u_resolution.value)

        item.mesh.scale.set(rect.width, rect.height, 1)
        // if (index === 0) {
        //   item.mesh.scale.x *= 1.05
        //   item.mesh.scale.y *= 1.05
        // }
      })
    }

    this.renderer.setSize(this.w, this.h)
    this.camera.aspect = this.w / this.h
    this.updateCamera()
    this.camera.updateProjectionMatrix()
  }

  // LOOP!
  render() {
    this.time += 0.5

    // FPS
    this.frameCount++
    const now = performance.now()
    if (now - this.lastTime >= 1000) {
      console.log('FPS:', this.frameCount)
      this.frameCount = 0
      this.lastTime = now
    }

    // time for main canvas
    if (this.imageStore) {
      this.imageStore.forEach((img) => {
        img.mouseX = this.lerp(img.mouseX, img.targetMouseX, this.lerpFactor)
        img.mouseY = this.lerp(img.mouseY, img.targetMouseY, this.lerpFactor)

        img.mesh.material.uniforms.u_time.value = 0.002 * this.time
        // img.mesh.material.uniforms.u_scroll.value = this.scrollValue
        img.mesh.material.uniforms.u_mouseX.value = img.mouseX
        img.mesh.material.uniforms.u_mouseY.value = img.mouseY
        img.mesh.material.uniforms.u_warpFactor.value = img.warpFactor

        // img.mesh.position.x -= 0.1 * (2 - 4 * this.targetMouseX)
        const isServices = img === this.imageStore[this.imageStore.length - 6]
        if (isServices) {
          img.mesh.material.uniforms.u_image_2.value =
            this.serviceTexturesGlobal[this.serviceActiveIndex]
        }

        const isFooter = img === this.imageStore[this.imageStore.length - 1]
        if (isFooter) {
          const rect = img.img.getBoundingClientRect()

          const progress = THREE.MathUtils.clamp(
            (this.h - rect.top) / rect.height,
            0,
            1
          )

          img.mesh.material.uniforms.u_scroll.value = progress
        } else {
          img.mesh.material.uniforms.u_scroll.value = this.scrollValue
        }
      })
    }
    // time for image canvas
    if ((this.isScrolling || this.isResizing) && this.imageStore) {
      this.setImagePositions()
    }

    // VER BODORRIO MOUSETRACK
    this.mouseX = this.lerp(
      this.mouseX,
      this.targetGlobalMouseX,
      this.lerpFactor
    )
    this.mouseY = this.lerp(
      this.mouseY,
      this.targetGlobalMouseY,
      this.lerpFactor
    )
    mousetrack.style.transform = `
    translate3d(${this.mouseX}px, ${this.mouseY}px, 0)
    translate(-50%, -50%)
  `

    // render & loop
    this.renderer.render(this.scene, this.camera)
    requestAnimationFrame(this.render.bind(this))
  }

  updateCamera() {
    this.fov =
      (2 * Math.atan(window.innerHeight / 2 / this.camera.position.z) * 180) /
      Math.PI
    this.camera.fov = this.fov
    // console.log(this.camera.fov)
  }

  // main plane
  async loadMainTextures() {
    const loader = new THREE.TextureLoader()
    const perlin = await loader.loadAsync(
      // githubToJsDelivr(
      //   'https://github.com/illysito/peso/blob/0294519c879b1beb194295665bea435293f643fa/imgs/perlinSquare.jpg'
      // )
      githubToJsDelivr(
        'https://github.com/illysito/peso/blob/59ffea901601114acb6e3a6daaea6ff12c9721c5/imgs/displacementSquare4.jpg'
      )
    )

    return perlin
  }

  // images
  async loadTextures() {
    // Image loader
    const loader = new THREE.TextureLoader()
    // "Video loader"
    // function loadVideo() {
    //   const video = document.createElement('video')

    //   video.crossOrigin = 'anonymous'
    //   video.muted = true
    //   video.loop = true
    //   video.playsInline = true
    //   video.src =
    //     'https://cdn.jsdelivr.net/gh/illysito/peso@501de17cfb57b13d48e76562b7add0bb2d774687/imgs/pesoReel3.mp4'

    //   video.play().catch(console.warn)

    //   return new THREE.VideoTexture(video)
    // }
    // const videoPaula = loadVideo()
    const perlin = await loader.loadAsync(
      githubToJsDelivr(
        'https://github.com/illysito/peso/blob/0294519c879b1beb194295665bea435293f643fa/imgs/perlinSquare.jpg'
      )
    )

    const texturesFront = await Promise.all([
      // HERO
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/ee742482720042cb40c20cf0640d60043ef8e0da/textures/AmorenelAireHeroGradient-4_-%20copia%202.jpg'
        )
      ),
      // CLAIM
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/440b3e93dcd403ec2af707c8e8397e61c76586b6/textures/AmorenelAireTransaprentBG2.png'
        )
      ),
      // WEDDINGS
      // Miri x Joan -- set
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/3a066863a5a6f1c2b3e8d9e2074f80296f806ce4/textures/BODA_M%26J-18.webp'
        )
      ),
      // Zoa x Diego -- gozando BN
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/04a272803d184b7b7db65fda964d26b2c89a2af4/textures/Z%26D_preview-48.webp'
        )
      ),
      // Conchi & Adrian -- novios
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/3a066863a5a6f1c2b3e8d9e2074f80296f806ce4/textures/Adria%CC%81n%20%26%20Conchi-574.webp'
        )
      ),
      // Conchi & Adrian -- crown
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/3a066863a5a6f1c2b3e8d9e2074f80296f806ce4/textures/Adria%CC%81n%20%26%20Conchi-58%20(1).webp'
        )
      ),
      // Conchi x Adrian -- coche BN
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/3a066863a5a6f1c2b3e8d9e2074f80296f806ce4/textures/Adria%CC%81n%20%26%20Conchi-253.webp'
        )
      ),
      // Miri & Joan -- tuneras
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/72c6399aaa812b904b4e3f21a5cd31098194000b/textures/BODA_M%26J-262.webp'
        )
      ),
      // Conchi x Adrian -- vestido BN
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/3a066863a5a6f1c2b3e8d9e2074f80296f806ce4/textures/Adria%CC%81n%20%26%20Conchi-23%20(1).webp'
        )
      ),
      // Amanda x Paula -- flores
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/72c6399aaa812b904b4e3f21a5cd31098194000b/textures/BODA_M%26J-496.webp'
        )
      ),
      // Amanda x Paula -- flores
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/3a066863a5a6f1c2b3e8d9e2074f80296f806ce4/textures/Boda%20Amanda%20%26%20Paula%20-29.webp'
        )
      ),
      // Miri x Joan -- ramo
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/04a272803d184b7b7db65fda964d26b2c89a2af4/textures/BODA_M%26J-590.webp'
        )
      ),
      // Zoa x Diego -- zoa
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/3a066863a5a6f1c2b3e8d9e2074f80296f806ce4/textures/Z%26D_preview-10.webp'
        )
      ),
      // SERVICES
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/440b3e93dcd403ec2af707c8e8397e61c76586b6/textures/AmorenelAireTransaprentBG2.png'
        )
      ),
      // TESTIMONIALS
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/04a272803d184b7b7db65fda964d26b2c89a2af4/textures/BODA_M%26J-590.webp'
        )
      ),
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/9e43d2cbf191e1bad96c1e22e30f890dd6e1768e/textures/BODA_M%26J-473%20(1).webp'
        )
      ),
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/9e43d2cbf191e1bad96c1e22e30f890dd6e1768e/textures/BODA_M%26J-473%20(1).webp'
        )
      ),
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/04a272803d184b7b7db65fda964d26b2c89a2af4/textures/Boda%20Amanda%20%26%20Paula%20-25.webp'
        )
      ),
      // FOOTER
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/5317c1c44dd6a16c268cb3c01682b6a72b9f425e/textures/Footer.jpg'
        )
      ),
    ])

    const texturesBack = await Promise.all([
      // HERO
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/ee742482720042cb40c20cf0640d60043ef8e0da/textures/AmorenelAireHeroGradient-4_-%20copia%203.jpg'
        )
      ),
      // CLAIM
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/2f4598679b420ad583a859884c6539ed00d8143e/textures/IMG_7695.jpeg'
        )
      ),
      // WEDDINGS
      // Zoa x Diego
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/dacd288aeee9687da773840962134ba9735a55e3/textures/Footer.jpg'
        )
      ),
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/dacd288aeee9687da773840962134ba9735a55e3/textures/Footer.jpg'
        )
      ),
      // Amanda x Paula
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/dacd288aeee9687da773840962134ba9735a55e3/textures/Footer.jpg'
        )
      ),
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/dacd288aeee9687da773840962134ba9735a55e3/textures/Footer.jpg'
        )
      ),
      // Conchi x Adrian
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/dacd288aeee9687da773840962134ba9735a55e3/textures/Footer.jpg'
        )
      ),
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/dacd288aeee9687da773840962134ba9735a55e3/textures/Footer.jpg'
        )
      ),
      // Conchi & Adrián - vestido BN
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/dacd288aeee9687da773840962134ba9735a55e3/textures/Footer.jpg'
        )
      ),
      // Miri x Joan
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/dacd288aeee9687da773840962134ba9735a55e3/textures/Footer.jpg'
        )
      ),
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/dacd288aeee9687da773840962134ba9735a55e3/textures/Footer.jpg'
        )
      ),
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/dacd288aeee9687da773840962134ba9735a55e3/textures/Footer.jpg'
        )
      ),
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/dacd288aeee9687da773840962134ba9735a55e3/textures/Footer.jpg'
        )
      ),
      // SERVICES
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/2f4598679b420ad583a859884c6539ed00d8143e/textures/IMG_7695.jpeg'
        )
      ),
      // TESTIMONIALS
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/899d82aa4ed6674de27b2c50dc29605add36efda/textures/Testimonials-2-24.png'
        )
      ),
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/899d82aa4ed6674de27b2c50dc29605add36efda/textures/Testimonials-2-26.png'
        )
      ),
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/899d82aa4ed6674de27b2c50dc29605add36efda/textures/Testimonials-2-25.png'
        )
      ),
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/899d82aa4ed6674de27b2c50dc29605add36efda/textures/Testimonials-2-27.png'
        )
      ),
      // FOOTER
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/5317c1c44dd6a16c268cb3c01682b6a72b9f425e/textures/Footer.jpg'
        )
      ),
    ])

    const servicesTextures = await Promise.all([
      // HERO
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/2f4598679b420ad583a859884c6539ed00d8143e/textures/IMG_7695.jpeg'
        )
      ),
      // CLAIM
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/fd553573ce0c483baa0da9e6010e96fa6792c9e0/textures/IMG_6591.jpeg'
        )
      ),
      // WEDDINGS
      // Zoa x Diego
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/2f4598679b420ad583a859884c6539ed00d8143e/textures/IMG_7695.jpeg'
        )
      ),
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/fd553573ce0c483baa0da9e6010e96fa6792c9e0/textures/IMG_6591.jpeg'
        )
      ),
      // Amanda x Paula
      loader.loadAsync(
        githubToJsDelivr(
          'https://github.com/illysito/amorenelaire/blob/2f4598679b420ad583a859884c6539ed00d8143e/textures/IMG_7695.jpeg'
        )
      ),
    ])

    return { perlin, texturesBack, texturesFront, servicesTextures }
  }

  async addImages() {
    const { perlin, texturesBack, texturesFront, servicesTextures } =
      await this.loadTextures()

    this.serviceTexturesGlobal = servicesTextures
    const parameters = [
      // HERO
      {
        amp: 18,
        freq: 6,
        offset: 0.052,
        offsetFactor: 0.8,
        needsSwitch: true,
        edgeIsDown: true,
        needsDistortion: true,
        warpFactor: 0.0,
        radiusMult: 1.2,
      },
      // CLAIM
      {
        amp: 2,
        freq: 3,
        offset: 2.14,
        offsetFactor: 2.52,
        needsSwitch: false,
        edgeIsDown: false,
        needsDistortion: false,
        warpFactor: 0.1,
        radiusMult: 4.4,
      },
      // WEDDINGS
      {
        amp: 2,
        freq: 3,
        offset: 2.14,
        offsetFactor: 2.52,
        needsSwitch: false,
        edgeIsDown: false,
        needsDistortion: false,
        warpFactor: 0.0,
        radiusMult: 1.2,
      },
      {
        amp: 3,
        freq: 3,
        offset: 2.14,
        offsetFactor: 2.52,
        needsSwitch: false,
        edgeIsDown: false,
        needsDistortion: false,
        warpFactor: 0.0,
        radiusMult: 1.2,
      },
      {
        amp: 2.5,
        freq: 3,
        offset: 1.14,
        offsetFactor: 2.52,
        needsSwitch: false,
        edgeIsDown: false,
        needsDistortion: false,
        warpFactor: 0.0,
        radiusMult: 1.2,
      },
      {
        amp: 2,
        freq: 3,
        offset: 1.14,
        offsetFactor: 2.52,
        needsSwitch: false,
        edgeIsDown: false,
        needsDistortion: false,
        warpFactor: 0.0,
        radiusMult: 1.2,
      },
      {
        amp: 3,
        freq: 3,
        offset: 1.14,
        offsetFactor: 2.52,
        needsSwitch: false,
        edgeIsDown: false,
        needsDistortion: false,
        warpFactor: 0.0,
        radiusMult: 1.2,
      },
      {
        amp: 2.5,
        freq: 3,
        offset: 4.14,
        offsetFactor: 2.52,
        needsSwitch: false,
        edgeIsDown: false,
        needsDistortion: false,
        warpFactor: 0.0,
        radiusMult: 1.2,
      },
      {
        amp: 2.5,
        freq: 3,
        offset: 4.14,
        offsetFactor: 2.52,
        needsSwitch: false,
        edgeIsDown: false,
        needsDistortion: false,
        warpFactor: 0.0,
        radiusMult: 1.2,
      },
      {
        amp: 2.5,
        freq: 3,
        offset: 4.14,
        offsetFactor: 2.52,
        needsSwitch: false,
        edgeIsDown: false,
        needsDistortion: false,
        warpFactor: 0.0,
        radiusMult: 1.2,
      },
      {
        amp: 2.5,
        freq: 3,
        offset: 4.14,
        offsetFactor: 2.52,
        needsSwitch: false,
        edgeIsDown: false,
        needsDistortion: false,
        warpFactor: 0.0,
        radiusMult: 1.2,
      },
      {
        amp: 2.5,
        freq: 3,
        offset: 4.14,
        offsetFactor: 2.52,
        needsSwitch: false,
        edgeIsDown: false,
        needsDistortion: false,
        warpFactor: 0.0,
        radiusMult: 1.2,
      },
      {
        amp: 2.5,
        freq: 3,
        offset: 4.14,
        offsetFactor: 2.52,
        needsSwitch: false,
        edgeIsDown: false,
        needsDistortion: false,
        warpFactor: 0.0,
        radiusMult: 1.2,
      },
      // SERVICES
      {
        amp: 2,
        freq: 3,
        offset: 2.14,
        offsetFactor: 2.52,
        needsSwitch: false,
        edgeIsDown: false,
        needsDistortion: false,
        warpFactor: 0.1,
        radiusMult: 4.4,
      },
      // TESTIMONIALS
      {
        amp: 2.5,
        freq: 3,
        offset: 4.14,
        offsetFactor: 2.52,
        needsSwitch: false,
        edgeIsDown: false,
        needsDistortion: false,
        warpFactor: 0.0,
        radiusMult: 1.2,
      },
      {
        amp: 2.5,
        freq: 3,
        offset: 4.14,
        offsetFactor: 2.52,
        needsSwitch: false,
        edgeIsDown: false,
        needsDistortion: false,
        warpFactor: 0.0,
        radiusMult: 1.2,
      },
      {
        amp: 2.5,
        freq: 3,
        offset: 4.14,
        offsetFactor: 2.52,
        needsSwitch: false,
        edgeIsDown: false,
        needsDistortion: false,
        warpFactor: 0.0,
        radiusMult: 1.2,
      },
      {
        amp: 2.5,
        freq: 3,
        offset: 4.14,
        offsetFactor: 2.52,
        needsSwitch: false,
        edgeIsDown: false,
        needsDistortion: false,
        warpFactor: 0.0,
        radiusMult: 1.2,
      },
      // FOOTER
      {
        amp: 5.5,
        freq: 6,
        offset: 0.9,
        offsetFactor: 1,
        needsSwitch: true,
        edgeIsDown: false,
        needsDistortion: true,
        warpFactor: 0.0,
        radiusMult: 1.2,
      },
    ]

    this.imageStore = this.domImageWrappers.map((img, index) => {
      const texture = texturesFront[index]
      const source = texture.image

      const imageResolution = new THREE.Vector2(
        texture.isVideoTexture ? source.videoWidth : source.width,
        texture.isVideoTexture ? source.videoHeight : source.height
      )
      // console.log('image RES:', imageResolution.x, imageResolution.y)

      let bounds = img.getBoundingClientRect()

      let seed = Math.random() * 20

      // create a mesh for each image
      // let geometry = new THREE.PlaneGeometry(bounds.width, bounds.height, 1, 1)
      let geometry = new THREE.PlaneGeometry(1, 1, 1, 1)
      let material = new THREE.ShaderMaterial({
        fragmentShader: frag,
        vertexShader: vert,
        uniforms: {
          u_time: { value: 0 },
          u_resolution: { value: new THREE.Vector2(1, 1) },
          u_imgResolution: {
            value: new THREE.Vector2(imageResolution.x, imageResolution.y),
          },
          u_seed: { value: seed },
          u_offset: { value: parameters[index].offset },
          u_offsetFactor: { value: parameters[index].offsetFactor },
          u_amp: { value: parameters[index].amp },
          u_freq: { value: parameters[index].freq },
          u_edgeIsDown: { value: parameters[index].edgeIsDown },
          u_needsDistortion: { value: parameters[index].needsDistortion },
          u_needsSwitch: { value: parameters[index].needsSwitch },
          u_warpFactor: { value: parameters[index].warpFactor },
          u_radiusMultiplier: { value: parameters[index].radiusMult },
          u_scroll: { value: 0.0 },
          u_mouseX: { value: 0.0 },
          u_mouseY: { value: 0.0 },
          u_image_1: { value: texturesFront[index] },
          u_image_2: { value: texturesBack[index] },
          u_displacement: { value: perlin },
        },
      })
      // material.transparent = true
      let mesh = new THREE.Mesh(geometry, material)

      this.scene.add(mesh)

      return {
        img: img,
        mesh: mesh,
        top: bounds.top,
        left: bounds.left,
        width: bounds.width,
        height: bounds.height,

        mouseX: 0.5,
        mouseY: 0.5,
        targetMouseX: 0.5,
        targetMouseY: 0.5,

        warpFactor: parameters[index].warpFactor,

        isVisible: true,
      }
    })

    this.renderer.compile(this.scene, this.camera)
    this.renderer.render(this.scene, this.camera)
  }

  setImagePositions() {
    // console.log(this.imageStore)
    this.imageStore.forEach((item) => {
      if (!item.isVisible) return
      const rect = item.img.getBoundingClientRect()

      item.mesh.position.x = rect.left - this.w / 2 + rect.width / 2 // operating with img width and screen width shift coord system from DOM to three.js
      item.mesh.position.y = -rect.top + this.h / 2 - rect.height / 2
    })
  }
}
