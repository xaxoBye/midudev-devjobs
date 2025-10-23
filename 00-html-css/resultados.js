console.log('hi runners')

const resultadoFiltros = document.querySelector('.resultado-filtros')
 const anclas = document.querySelectorAll('.ancle-apply-job')

// console.log(anclas)

// for (const ancla of anclas) {
//     ancla.addEventListener('click', (e) => {
//         e.preventDefault()
//         e.target.textContent='¡Aplicado!'
//         e.target.disabled= true;
//         e.target.classList.add('is-applied')  
//     }) 
// }

resultadoFiltros.addEventListener('click', (e) => {
    e.preventDefault()
    const elemento = e.target
    console.log()

    if(elemento.classList.contains('ancle-apply-job')) {
        console.log('soy un ancle' , e.target)
        elemento.textContent='¡Aplicado!'
        elemento.disabled= true;
        elemento.classList.add('is-applied')
    }
})


const ubicacion = document.getElementById('filtro-ubicacion')
const articulos = document.getElementsByTagName('article')



//console.log('articulos: ', articulos)

ubicacion.addEventListener('change', (e) => {
    console.log('ubicacion: ', ubicacion)
    const localizacion = ubicacion.value
    console.log('localizacion: ', localizacion)

    // const localizacion2 = e.target.value
    // console.log('localizacion2: ', localizacion2)

    for (const arti of articulos) {
        //const ubicacionArti = arti.getAttribute('data-ubicacion')
        const ubicacionArti = arti.dataset.ubicacion
        console.log('ubicacion: ', ubicacionArti)

        if(localizacion !== '0' && ubicacionArti !== localizacion){
            arti.classList.add('is-oculto-article')
        } else {
            arti.classList.remove('is-oculto-article')
        }
        // const elementSmall = arti.querySelector('h3 small')
        // const txtUbicacion = elementSmall.textContent.split('|').pop().trim()
        // console.log('pequeño: ', txtUbicacion)
    }
})

const buscadorInput = document.getElementById('busqueda-empleo-input')

buscadorInput.addEventListener('input', () => {
    console.log(buscadorInput.value)
})

// // se dispara cuando el elemento ierde el foco
// buscadorInput.addEventListener('blur', () => {
//     console.log('salgo del input: ', buscadorInput.value)
// })

// // se dispara cuando entras dentro del elemento
// buscadorInput.addEventListener('focus', () => {
//     console.log('entro en el input: ', buscadorInput.value)
// })


// const frmBusquedaEmpleo = document.getElementById("frm-busqueda-empleo")

// frmBusquedaEmpleo.addEventListener('submit', (e) => {
//     e.preventDefault()
//     console.log("Enviando información - SUBMIT ", e.target)
// })

// document.addEventListener('keydown', function(event) {
//     console.log("Tecla presionada: ", event.key)
//     console.log("¿Esta pulsada la tecla shift?", event.shiftkey)
//     console.log("¿Está pulsada la tecla ctrl?", event.ctrlKey)
//     console.log("¿Está pulsada la tecla alt?", event.altKey)
// })