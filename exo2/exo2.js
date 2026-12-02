const notes = [
    12, 8, 15, 20, 5, 10, 18, 20, 3, 14,
    9, 11, 16, 7, 20, 13, 6, 19, 10, 2
];

function afficherTableau(tab) {
    const table = document.createElement("table");
    const entete = table.insertRow();

    ["N°", "Note"].forEach(titre => {
        const th = document.createElement("th");
        th.textContent = titre;
        entete.appendChild(th);
    });

    for (let i = 0; i < tab.length; i++) {
        const ligne = table.insertRow();
        ligne.insertCell().textContent = i + 1;
        ligne.insertCell().textContent = tab[i];
    }

    document.getElementById("tableau").appendChild(table);
}

function moyenne(tab) {
    let somme = 0;

    for (let i = 0; i < tab.length; i++) {
        somme += tab[i];
    }

    return somme / tab.length;
}

function meilleureNote(tab) {
    let max = tab[0];

    for (let i = 1; i < tab.length; i++) {
        if (tab[i] > max) {
            max = tab[i];
        }
    }

    return max;
}

function pireNote(tab) {
    let min = tab[0];

    for (let i = 1; i < tab.length; i++) {
        if (tab[i] < min) {
            min = tab[i];
        }
    }

    return min;
}

function nbSuperieuresOuEgalesA10(tab) {
    let compteur = 0;

    for (let i = 0; i < tab.length; i++) {
        if (tab[i] >= 10) {
            compteur++;
        }
    }

    return compteur;
}

function nbEgalesA(tab, valeur) {
    let compteur = 0;

    for (let i = 0; i < tab.length; i++) {
        if (tab[i] === valeur) {
            compteur++;
        }
    }

    return compteur;
}

afficherTableau(notes);

const max = meilleureNote(notes);

document.getElementById("stats").innerHTML = `
    <p><strong>Moyenne :</strong> ${moyenne(notes).toFixed(2)}</p>
    <p><strong>Meilleure note :</strong> ${max}</p>
    <p><strong>Plus mauvaise note :</strong> ${pireNote(notes)}</p>
    <p><strong>Nombre de notes >= 10 :</strong>
    ${nbSuperieuresOuEgalesA10(notes)}</p>
    <p><strong>Nombre de notes égales à la meilleure note (${max}) :</strong>
    ${nbEgalesA(notes, max)}</p>
`;
