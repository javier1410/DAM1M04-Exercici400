"use strict"

const midaCasella = 100
const numFiles = 3
const numColumnes = 3

const taulerResolt = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 0]
]

let tauler = []
let moviments = 0

let posicioBuit = {
  fila: 2,
  columna: 2
}

function init() {

  // Definir els valors de les variables CSS
  const refCSSRoot = document.documentElement
  refCSSRoot.style.setProperty("--mida", midaCasella + "px")
  refCSSRoot.style.setProperty("--files", numFiles)
  refCSSRoot.style.setProperty("--columnes", numColumnes)

  // Obtenir referència al tauler
  const refTauler = document.getElementById("tauler")

  // Crear caselles base
  for (let fila = 0; fila < numFiles; fila++) {
    for (let columna = 0; columna < numColumnes; columna++) {
      const refCasella = document.createElement("div")
      refCasella.classList.add("casella")
      refCasella.style.left = `${columna * midaCasella}px`
      refCasella.style.top = `${fila * midaCasella}px`
      refTauler.appendChild(refCasella)
    }
  }

  // Crear 8 fitxes
  for (let numero = 1; numero <= 8; numero++) {
    const refFitxa = document.createElement("div")
    refFitxa.classList.add("fitxa")
    refFitxa.setAttribute("id", `fitxa${numero}`)
    refFitxa.style.backgroundImage = `url('assets/${numero}.png')`
    refTauler.appendChild(refFitxa)
  }

  // Event botó reset
  const refReset = document.getElementById("btnReinici")
  refReset.addEventListener("click", reinicia)

  reinicia()
}

function copiaTaulerResolt() {
  return [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 0]
  ]
}

function trobaBuit() {
  for (let fila = 0; fila < numFiles; fila++) {
    for (let columna = 0; columna < numColumnes; columna++) {
      if (tauler[fila][columna] === 0) {
        posicioBuit.fila = fila
        posicioBuit.columna = columna
        return
      }
    }
  }
}

function esAdjacent(fila, columna) {
  const df = fila - posicioBuit.fila
  const dc = columna - posicioBuit.columna
  return Math.abs(df) + Math.abs(dc) === 1
}

function mouFitxa(fila, columna) {

  if (tauler[fila][columna] === 0) {
    return
  }

  if (!esAdjacent(fila, columna)) {
    return
  }

  const valorFitxa = tauler[fila][columna]

  tauler[posicioBuit.fila][posicioBuit.columna] = valorFitxa
  tauler[fila][columna] = 0

  posicioBuit.fila = fila
  posicioBuit.columna = columna

  moviments++
  actualitzaDOM()

  if (estaResolt()) {
    const refMissatge = document.getElementById("missatge")
    refMissatge.textContent = `Puzle resolt en ${moviments} moviments!`
  }
}

function actualitzaDOM() {

  for (let fila = 0; fila < numFiles; fila++) {
    for (let columna = 0; columna < numColumnes; columna++) {

      const valor = tauler[fila][columna]

      if (valor !== 0) {
        const refFitxa = document.getElementById(`fitxa${valor}`)
        const posicioX = columna * midaCasella
        const posicioY = fila * midaCasella

        refFitxa.style.transform = `translate(${posicioX}px, ${posicioY}px)`

        // event actual
        refFitxa.onclick = () => mouFitxa(fila, columna)
      }
    }
  }

  const refInfo = document.getElementById("info")
  refInfo.textContent = `Moviments: ${moviments}`
}

function estaResolt() {
  for (let fila = 0; fila < numFiles; fila++) {
    for (let columna = 0; columna < numColumnes; columna++) {
      if (tauler[fila][columna] !== taulerResolt[fila][columna]) {
        return false
      }
    }
  }
  return true
}

function obtenirVeinsBuit() {
  const veins = []

  const fila = posicioBuit.fila
  const columna = posicioBuit.columna

  if (fila > 0) {
    veins.push({ fila: fila - 1, columna: columna })
  }
  if (fila < numFiles - 1) {
    veins.push({ fila: fila + 1, columna: columna })
  }
  if (columna > 0) {
    veins.push({ fila: fila, columna: columna - 1 })
  }
  if (columna < numColumnes - 1) {
    veins.push({ fila: fila, columna: columna + 1 })
  }

  return veins
}

function barreja(passos = 100) {

  for (let i = 0; i < passos; i++) {
    const veins = obtenirVeinsBuit()
    const aleatori = Math.floor(Math.random() * veins.length)
    const veina = veins[aleatori]

    const valorFitxa = tauler[veina.fila][veina.columna]

    tauler[posicioBuit.fila][posicioBuit.columna] = valorFitxa
    tauler[veina.fila][veina.columna] = 0

    posicioBuit.fila = veina.fila
    posicioBuit.columna = veina.columna
  }
}

function reinicia() {
  tauler = copiaTaulerResolt()
  trobaBuit()
  barreja(120)
  moviments = 0

  const refMissatge = document.getElementById("missatge")
  refMissatge.textContent = ""

  actualitzaDOM()
}