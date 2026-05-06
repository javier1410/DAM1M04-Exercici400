
// ===============================
// CONFIGURACIÓ DEL TAULER
// ===============================

const midaCasella = 100
const numFiles = 3
const numColumnes = 3


const taulerResolt = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 0]
]

// ===============================
// VARIABLES DEL JOC
// ===============================

let tauler = []
let moviments = 0

// Posició actual de la casella buida
let posicioBuit = {
  fila: 2,
  columna: 2
}

// ===============================
// INICIALITZACIÓ DEL JOC
// ===============================

function init() {

  // Definir variables CSS dinàmiques
  const refCSSRoot = document.documentElement
  refCSSRoot.style.setProperty("--mida", midaCasella + "px")
  refCSSRoot.style.setProperty("--files", numFiles)
  refCSSRoot.style.setProperty("--columnes", numColumnes)

  // Referència al contenidor del tauler
  const refTauler = document.getElementById("tauler")

 
  
 

  // CREAR FITXES DEL PUZLE
  

  for (let numero = 1; numero <= 8; numero++) {

    const refFitxa = document.createElement("div")

    refFitxa.classList.add("fitxa")

    refFitxa.setAttribute("id", `fitxa${numero}`)

    refFitxa.style.backgroundImage = `url('assets/${numero}.png')`

    refTauler.appendChild(refFitxa)
  }

  
  // EVENT BOTÓ REINICI
 

  const refReset = document.getElementById("btnReinici")

  refReset.addEventListener("click", reinicia)

  // Iniciar partida
  reinicia()
}

// ===============================
// COPIAR TAULER RESOLT
// ===============================

function copiaTaulerResolt() {

  return [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 0]
  ]
}

// ===============================
// TROBAR POSICIÓ DEL BUIT
// ===============================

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

// ===============================
// COMPROVAR ADJACÈNCIA
// ===============================

function esAdjacent(fila, columna) {

  const df = fila - posicioBuit.fila
  const dc = columna - posicioBuit.columna

  return Math.abs(df) + Math.abs(dc) === 1
}

// ===============================
// MOURE FITXA
// ===============================

function mouFitxa(fila, columna) {

  // No fer res si és el buit
  if (tauler[fila][columna] === 0) {
    return
  }

  // Només es poden moure fitxes adjacents
  if (!esAdjacent(fila, columna)) {
    return
  }

  const valorFitxa = tauler[fila][columna]

  // Intercanvi de posicions
  tauler[posicioBuit.fila][posicioBuit.columna] = valorFitxa
  tauler[fila][columna] = 0

  // Actualitzar posició del buit
  posicioBuit.fila = fila
  posicioBuit.columna = columna

  moviments++

  // Actualitzar interfície
  actualitzaDOM()

  // Comprovar victòria
  if (estaResolt()) {

    const refMissatge = document.getElementById("missatge")

    refMissatge.textContent =
      `Puzle resolt en ${moviments} moviments!`
  }
}

// ===============================
// ACTUALITZAR INTERFÍCIE
// ===============================

function actualitzaDOM() {

  for (let fila = 0; fila < numFiles; fila++) {

    for (let columna = 0; columna < numColumnes; columna++) {

      const valor = tauler[fila][columna]

      // Ignorar casella buida
      if (valor !== 0) {

        const refFitxa =
          document.getElementById(`fitxa${valor}`)

        const posicioX = columna * midaCasella
        const posicioY = fila * midaCasella

        // Moure visualment la fitxa
        refFitxa.style.transform =
          `translate(${posicioX}px, ${posicioY}px)`

        // Assignar event click
        refFitxa.onclick =
          () => mouFitxa(fila, columna)
      }
    }
  }

  // Mostrar comptador de moviments
  const refInfo = document.getElementById("info")

  refInfo.textContent = `Moviments: ${moviments}`
}

// ===============================
// COMPROVAR SI ESTÀ RESOLT
// ===============================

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

// ===============================
// OBTENIR VEÏNS DEL BUIT (per barrejar)
// ===============================

function obtenirVeinsBuit() {

  const veins = []

  const fila = posicioBuit.fila
  const columna = posicioBuit.columna

  // Dalt
  if (fila > 0) {
    veins.push({
      fila: fila - 1,
      columna: columna
    })
  }

  // Baix
  if (fila < numFiles - 1) {
    veins.push({
      fila: fila + 1,
      columna: columna
    })
  }

  // Esquerra
  if (columna > 0) {
    veins.push({
      fila: fila,
      columna: columna - 1
    })
  }

  // Dreta
  if (columna < numColumnes - 1) {
    veins.push({
      fila: fila,
      columna: columna + 1
    })
  }

  return veins
}

// ===============================
// BARREJAR PUZLE
// ===============================

function barreja(passos = 100) {

  for (let i = 0; i < passos; i++) {

    const veins = obtenirVeinsBuit()

    const aleatori =
      Math.floor(Math.random() * veins.length)

    const veina = veins[aleatori]

    const valorFitxa =
      tauler[veina.fila][veina.columna]

    // Intercanvi amb el buit
    tauler[posicioBuit.fila][posicioBuit.columna] =
      valorFitxa

    tauler[veina.fila][veina.columna] = 0

    // Actualitzar posició del buit
    posicioBuit.fila = veina.fila
    posicioBuit.columna = veina.columna
  }
}

// ===============================
// REINICIAR PARTIDA
// ===============================

function reinicia() {

  // Copiar tauler resolt
  tauler = copiaTaulerResolt()

  // Trobar buit inicial
  trobaBuit()

  // Barrejar fitxes
  barreja(120)

  // Reiniciar comptador
  moviments = 0

  // Esborrar missatge final
  const refMissatge =
    document.getElementById("missatge")

  refMissatge.textContent = ""

  // Actualitzar pantalla
  actualitzaDOM()
}