/**
 * Módulo de funciones utilitarias.
 * Este archivo contiene funciones auxiliares que serán utilizadas y llamadas
 * desde el archivo principal para realizar varias operaciones.
 */

import { stays } from "./stays.js";

// let continerStays =document.querySelector("#conteinerStays")
// function mostrarStays(staysArray){
//     continerStays.innerHTML="";
//     let contador=0;
//     staysArray.forEach((estancia)=>{
//         estancia.beds =0;
//     })
// }

mostrarLugares();
const contenedor = document.getElementById("tarjeta");


function mostrarLugares() {
    const contenedor = document.getElementById("tarjeta");

    contenedor.innerHTML = "";

    for (let i = 0; i < stays.length; i++) {

        const lugar = stays[i];

        contenedor.innerHTML += `
            <div >

            <img class="rounded-3xl w-full h-60 object-cover p-4" src="${lugar.photo}" alt="${lugar.title}">
            <div class="flex justify-between text-xs text-gray-600">
            <div class="flex items-center gap-2 text-xs text-gray-600">

             ${lugar.superHost ? 
            `<span class="border border-black rounded-full px-2 py-1 text-[10px] font-bold">
            SUPER HOST
            </span>` 
            : ""}
             <p>
            ${lugar.type} ${lugar.beds ? ". " + lugar.beds + " beds" : ""}
            </p>

            </div>
            <span class="flex items-center gap-1">
             <img src="/icons/estrella.svg" alt="star" class="w-4 h-4"> ${lugar.rating} </span>
            </div>
            <h2 class="text-lg font-bold"> ${lugar.title} </h2> 
           
            </div>

        `;
    }
}




let btn=document.querySelector("#btn");
let busqueda= document.querySelector("#dropdwn");
let lista =document.querySelector("#lista");
//quien va abrio cerrarlo el boton ose es el escuchador de eventos
btn.addEventListener("click",function (e){
    busqueda.classList.toggle("hidden");

});
//para que se cierre si presiono en cualquier otro lugar puedo agregar un escuchador 
//de eventos directamente del documento
document.addEventListener("click",function (e) {
    // console.log(e.target);
    //estamos preguntando en el elemento menu contiene el elemento en el que se ha hecho clic?
    if(!busqueda.contains(e.target) && !btn.contains(e.target)) {
        busqueda.classList.add("hidden");
    }           //si se ha hecho click en el btn

});

//vamos a tomar la lista con innerhtml
lista.innerHTML = "";
//insertar de forma dinamica
//le damos una categoria de todo nuestro array de opciones
stays.forEach((categoria) => {
    lista.innerHTML += `<div  class=" h-screen  bg-gray-700 flex items-center justify-center text-xs  rounded-l-2xl shadow-2xl hover hover:text-zinc-500" >${categoria.city}</div>`;
});




// let btnAddLocation= document.querySelector("#btnAddLocation");

// inputCiudad.addEventListener("input", ()=>{

//     let valorCiudad = inputCiudad.value;

//     filtrarCiudad(valorCiudad);

// });
// function filtrarCiudad(ciudad){

//     const resultado = stays.filter((elemento)=>{

//         return elemento.city
//         .toLowerCase()
//         .includes(ciudad.toLowerCase());

//     });

//     mostrarLugares(resultado);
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