const p1 = document.getElementById("P1");
const p2 = document.getElementById("P2");
const p3 = document.getElementById("P3");

const champCouleur = document.getElementById("couleur");

document.getElementById("btnCouleur").addEventListener("click", function () {
    p1.style.color = champCouleur.value;
});

document.getElementById("btnCentrer").addEventListener("click", function () {
    p2.style.textAlign = "center";
});

document.getElementById("btnReinit").addEventListener("click", function () {
    p2.style.textAlign = "";
});

document.getElementById("btnMasquer").addEventListener("click", function () {
    p3.style.display = "none";
});

document.getElementById("btnReafficher").addEventListener("click", function () {
    p3.style.display = "";
});
