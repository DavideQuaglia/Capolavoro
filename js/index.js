"option strict";
function milan(){
    window.location.href = "#milan";
}
function inter(){
    window.location.href = "#inter";
}
function juve(){
    window.location.href = "#juve";
}
function napoli(){
    window.location.href = "#napoli";
}
function roma(){
    window.location.href = "#roma";
}
function lazio(){
    window.location.href = "#lazio";
}
function altre(){
    window.location.href = "#altre";
}
window.onload=function(){
    let bottoniAcquista= document.querySelectorAll(".mod-carte .btn");
    for(let i=0; i<bottoniAcquista.length; i++)
    {
        bottoniAcquista[i].addEventListener('click', function () {
        alert("Articolo aggiunto al carrello!");
        });
    }
    let bottoniAcquistaAltre= document.querySelectorAll(".mod-altre .btn");
    for(let i=0; i<bottoniAcquistaAltre.length; i++)
    {
        bottoniAcquistaAltre[i].addEventListener('click', function () {
        alert("Articolo aggiunto al carrello!");
        });
    }
}
function carrello(){
    window.open("carrello.html", "_blank");
}