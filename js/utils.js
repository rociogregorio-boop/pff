/**
 * Módulo de funciones utilitarias.
 * Este archivo contiene funciones auxiliares que serán utilizadas y llamadas
 * desde el archivo principal para realizar varias operaciones.
 */


import { stays } from "./stays.js";

let docHtml = document.querySelector("#html")
let btnDarck = document.querySelector("#btnDark")
btnDarck.addEventListener("click",cambiarDarkMode) 
function cambiarDarkMode(){
docHtml.classList.toggle("dark")
}



const tarjeta = document.querySelector("#tarjeta");




let btn=document.querySelector("#btn");
let dropdwn= document.querySelector("#dropdwn");

//quien va abrio cerrarlo el boton ose es el escuchador de eventos
btn.addEventListener("click",function (){
    dropdwn.classList.toggle("hidden");

});
//para que se cierre si presiono en cualquier otro lugar puedo agregar un escuchador 
//de eventos directamente del documento
document.addEventListener("click",function (e) {
    // console.log(e.target);
    //estamos preguntando en el elemento menu contiene el elemento en el que se ha hecho clic?
    if(!dropdwn.contains(e.target) && !btn.contains(e.target)) {
        dropdwn.classList.add("hidden");
    }           //si se ha hecho click en el btn

});




function mostrarLugares(objetoArray) { //esta funcion crea una tarjeta de una estancia

    
    let lugar = objetoArray

    tarjeta.innerHTML += ` 
            <div >

            <img class="rounded-3xl w-full h-60 object-cover p-4" src="${lugar.photo}" alt="${lugar.title}">
            <div class="flex justify-between text-xs text-gray-600">
            <div class="flex items-center gap-2 text-xs text-gray-600">

             ${lugar.superHost ?
           `  <span class="border border-black rounded-full px-2 py-1 text-[10px] font-bold dark:text-[#EBEFF5]">
                SUPER HOST
            </span>` 
            : ""}
             <p>
            ${lugar.type} ${lugar.beds ? ". " + lugar.beds + " beds" : ""}
            </p>

            </div>
            <span class="flex items-center gap-1">
             <img src="/icons/estrella.svg" alt="star" class="w-4 h-4 "> ${lugar.rating} </span>
            </div>
            <h2 class="text-lg font-bold dark:text-[#EBEFF5]"> ${lugar.title} </h2> 
           
            </div>

        `;
}
// mostrarLugares(stays[0])
//esta funcion me  muestra todas las estancias
function mostrarTodas (array){
    const arreglo = array 
    arreglo.forEach((elemento)=>{
        mostrarLugares(elemento)
    })
}
mostrarTodas(stays)
//-------------------filtraCity----------------------------------

let al=document.querySelector("#al")
let inputCiudad = document.querySelector("#lista");//input city


 
//evento cuando presiono el search 
//esta funcion filtra la busqueda de ciudad 
function filtrarCiudad(){
//obtiene lo que escribe el usuario
let ciudad = inputCiudad.value.toLowerCase()
//filtra el array
//si la ciudad contiene lo que escribio el usuario
//pasa el filtro tolowewcase
let resultado = stays.filter((lugar)=> 
lugar.city.toLowerCase().includes(ciudad)
)

tarjeta.innerHTML = ""

resultado.forEach((lugar)=>{
mostrarLugares(lugar)
})

}
// filtrarCiudad()
 inputCiudad.addEventListener("input",()=>{
 filtrarCiudad() 
 al.innerHTML=inputCiudad.value
 }) 
 //--------------------click
let btnAddGuest=document.querySelector("#btnAddGuest");
let addGuestAC= document.querySelector("#addGuestAC");

btnAddGuest.addEventListener("click",function (){
    addGuestAC.classList.toggle("hidden");
    });
/////-------------------


//---adult
let menosAdult =document.querySelector("#menosAdult");
let masAdult= document.querySelector("#masAdult");
let adultCount = document.querySelector("#adultCount"); 
let contador = 0;
let contadorNinos=0;
let suma=0;

masAdult.addEventListener('click', () => {
    contador++; 
    adultCount.textContent = contador;
    suma=contador+contadorNinos
    btnAddGuest.value =Number(suma);
    
    let ciudad=inputCiudad.value
    let huesped=Number(btnAddGuest.value)
   
    if(inputCiudad.value!="" && huesped>0){
          filtrartodo(ciudad,huesped)
      }else {
          filtrarCiudad()
      }   
  

});
menosAdult.addEventListener('click', () => {
    contador--; 
    adultCount.textContent = contador;
    suma=contador+contadorNinos
     btnAddGuest.value = Number(suma);
      filtrartodo(inputCiudad.value,btnAddGuest.value)
    
});
////----ninos---
let menosNinos =document.querySelector("#menosNinos");
let masNinos= document.querySelector("#masNinos");
let childCount= document.querySelector("#childCount");

masNinos.addEventListener('click', () => {
     contadorNinos++;
     childCount.textContent =contadorNinos; 
     suma=contador+contadorNinos
   btnAddGuest.value = Number(suma);
    filtrartodo(inputCiudad.value,btnAddGuest.value)
});
menosNinos.addEventListener('click', () => {
     contadorNinos--;
     childCount.textContent = contadorNinos; 
     suma=contador+contadorNinos
   btnAddGuest.value = Number(suma);
    filtrartodo(inputCiudad.value,btnAddGuest.value)
});
 

function filtrartodo(ccity, guest) {

    tarjeta.innerHTML = ""
    let ciudad = ccity.toLowerCase()


    stays.forEach((obj) => {
        if (
            obj.city.toLowerCase().includes(ciudad) &&
            obj.maxGuests >= guest
        ) {
            mostrarLugares(obj)
        }
    })

};



let btnBuscar = document.querySelector("#btnBuscar");
let closeModal= document.querySelector("#closeModal");
function toggleModal(){
dropdwn.classList.toggle("hidden")
}
btnBuscar.addEventListener("click",toggleModal)
closeModal.addEventListener("click",toggleModal)


// btnBuscar.addEventListener("click",(e)=>{
//     e.stopPropagation();
// dropdwn.classList.toggle("hidden");
// });
//     document.addEventListener("click",function (e) {
//          console.log(e.target);
// if(!dropdwn.contains(e.target) && !btn.contains(e.target)) {

// dropdwn.classList.add("hidden");
// }
//     });

// btn.addEventListener("click",function (e){
//     dropdwn.classList.toggle("hidden");

// });
//para que se cierre si presiono en cualquier otro lugar puedo agregar un escuchador 
//de eventos directamente del documento
// document.addEventListener("click",function (e) {
    // console.log(e.target);
    //estamos preguntando en el elemento menu contiene el elemento en el que se ha hecho clic?
    // if(!dropdwn.contains(e.target) && !btn.contains(e.target)) {
    //     dropdwn.classList.add("hidden");
    // }           //si se ha hecho click en el btn

    
// Mostrar/Ocultar el panel de invitados{}
// const btnAddGuest = document.querySelector("#btnAddGuest");
// const addGuestAC = document.querySelector("#addGuestAC");

// btnAddGuest.addEventListener("click", (e) => {
//     e.stopPropagation(); // Evita que se cierre al hacer clic dentro
//     addGuestAC.classList.toggle("hidden");
// });

// // Cerrar el modal al hacer clic en el fondo oscuro
// document.querySelector("#closeModalArea").addEventListener("click", () => {
//     document.querySelector("#dropdwn").classList.add("hidden");
// });

// // Actualización de la suma (Tu código actual pero corregido)
// function actualizarSuma() {
//     let total = contador + contadorNinos;
//     btnAddGuest.value = total > 0 ? `${total} guests` : "";
//     // Aquí llamas a tu función de filtrado
//     filtrartodo(document.querySelector("#lista").value, total);
// }


// let btnAddLocat=document.querySelector("#btnAddLocat");
// let submenu = document.querySelector("#submenucontenedor")
// let guest = document.querySelector("#guest")
// btnAddLocat.addEventListener("click",function(e) {
//     submenu.classList.toggle("hidden");
//     guest.classList.toggle("#hidden")

// })
// function filtrarCiudad(ciudad){

//     const resultado = stays.filter((elemento)=>{
//         return elemento.city.toLowerCase().includes(ciudad.toLowerCase())
//     })

//     mostrarLugares(resultado)

// }

// let contenedor=document.querySelector("#contenedor");
// contenedor.addEventListener("input",()=>{
//     let valorCiudad=contenedor.value

// })
 
// function filtrarCiudad(ciudad){
//     stays.forEach((elemento)=>{
//     if (elemento.city=== ciudad){
//     mostrarLugares(elemento)    
//     }
//     })
// }

// function filtrarStays(location, maxGuest){
//     return stays.filter(stays=> {
//         const coincideLocation = !location || stays.city ===location;
//         const coincidenGuest = maxGuest === 0 || stays.maxGuests >= maxGuests;
//         return coincideLocation && coincidenGuest;
//     })
// }












// const modal = document.getElementById("modal");
// const closeModal = document.getElementById("closeModal");
// const openModal = document.getElementById("addLoc"); // o el botón que quieras
// const searchBtn = document.getElementById("searchBtn");

// function toggleModal() {
//     modal.classList.toggle("hidden");
// }

//  abrir
// openModal.addEventListener("click", toggleModal);

//  cerrar con X
// closeModal.addEventListener("click", toggleModal);

//  cerrar con Search
// searchBtn.addEventListener("click", toggleModal);

// let ubicacion = document.querySelector("#ubicacion")
// let invitado = document.querySelector("#invitado")
// let busqueda = document.querySelector("#busqueda")
// let addContactBtn = document.querySelector("#addContactBtn");
// let modal = document.querySelector("#modal");
// let closeModal = document.querySelector("#closeModal");
 
// function toggleModal(){
//     modal.classList.toggle("hidden")

// }
// addContactBtn.addEventListener("click",toggleModal)
// closeModal.addEventListener("click",toggleModal)