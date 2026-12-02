const phrases = [
    "JavaScript est un langage de programmation.",
    "Le DOM permet de manipuler une page HTML.",
    "Un tableau peut contenir plusieurs éléments.",
    "Apprendre en pratiquant est la meilleure méthode."
];

function afficherListe(tableau, idConteneur) {
    const conteneur = document.getElementById(idConteneur);
    const ul = document.createElement("ul");

    for (let i = 0; i < tableau.length; i++) {
        const li = document.createElement("li");
        li.textContent = tableau[i];
        ul.appendChild(li);
    }

    conteneur.appendChild(ul);
}

afficherListe(phrases, "resultat");
