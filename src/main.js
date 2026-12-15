// GENERAL
import button from './features/motion/button'
import logoMotion from './features/motion/logoMotion'
import menu from './features/motion/menu'

import './styles/style.css'

console.log('El ammmmmmorsito esta en el aire!')

//#region Adan Moreno
async function runAdanMorenoWorld() {
  const { default: worldHomeAdan } = await import(
    './features/world/adanMoreno/world'
  )
  worldHomeAdan()
}
//#endregion

// HOME
async function runHomeFunctions() {
  const { default: worldHome } = await import('./features/world/worldHome')
  // const { default: logoMotion } = await import('./features/motion/logoMotion')
  // const { default: menu } = await import('./features/motion/menu')
  const { default: scroll_hero } = await import('./features/motion/scroll_HOME')
  const { default: hovers } = await import('./features/motion/hovers_HOME')
  // const { default: button } = await import('./features/motion/button')

  new worldHome()
  logoMotion()
  menu()
  scroll_hero()
  hovers()
  button()
}

// SERVICIOS

// ORGANIZACION INTEGRAL
async function runOrganizacionIntegralFunctions() {
  const { default: organizacionIntegralSVG } = await import(
    './features/servicios/organizacionIntegral'
  )

  organizacionIntegralSVG()
  menu()
}

// BODORRIOS
async function runBodorriosFunctions() {
  const { default: bodorriosMotion } = await import(
    './features/motion/bodorriosMotion'
  )

  menu()
  bodorriosMotion()
  // button()
  logoMotion()
}

// LAB
async function runLabFunctions() {
  const { default: lab } = await import('./features/motion/lab')

  lab()
  button()
}

// CONTACT
async function runContactFunctions() {
  const { default: contact } = await import('./features/motion/contact')

  menu()
  contact()
  button()
  logoMotion()
}

const body = document.body

// home
if (body.classList.contains('body__home')) runHomeFunctions()
// servicios
if (body.classList.contains('body__organizacion')) {
  runOrganizacionIntegralFunctions()
}
// bodorrios
if (body.classList.contains('body__bodorrios')) {
  runBodorriosFunctions()
}
// lab
if (body.classList.contains('body__lab')) {
  runLabFunctions()
}
// contact
if (body.classList.contains('body__contact')) {
  runContactFunctions()
}
if (body.classList.contains('adan-moreno')) runAdanMorenoWorld()
