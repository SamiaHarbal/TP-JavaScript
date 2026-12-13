// ============================
// Exercice 1
// ============================

console.log("Bienvenue dans mon panier");

// ============================
// Exercice 2
// ============================

console.log("Exercice 2");

let prix = "250";
let quantite = "3";
const tauxTVA = 0.20;

// Question 1
console.log(typeof prix);
console.log(typeof quantite);
console.log(typeof tauxTVA);

// Question 2
console.log(prix + quantite);

// Question 3
console.log(prix * quantite);

// Question 4
prix = Number(prix);
quantite = Number(quantite);

console.log(typeof prix);
console.log(typeof quantite);

// Question 5
let montantHT = prix * quantite;
let montantTVA = montantHT * tauxTVA;
let montantTTC = montantHT + montantTVA;

console.log("Montant HT : " + montantHT + " DH");
console.log("Montant TVA : " + montantTVA + " DH");
console.log("Montant TTC : " + montantTTC + " DH");

// ============================
// Exercice 3
// ============================

console.log("Exercice 3");

let produit = {
    id: 1,
    nom: "Clavier",
    prix: 250,
    quantite: 2,
    categorie: "Informatique"
};

// Question 1
console.log({...produit});

// Question 2
produit.prix = 280;

// Question 3
produit.disponible = true;

// Question 4
produit.description = null;

// Question 5
delete produit.categorie;

// Question 6
console.log(produit.marque);

console.log(produit);

// ============================
// Exercice 4
// ============================

console.log("Exercice 4");

let p1 = {
    nom: "Souris",
    prix: 150
};

let p2 = p1;
p2.prix = 200;

// Question 1
console.log(p1.prix);
console.log(p2.prix);

// Questions 2 et 3
// p1 et p2 referencent le meme objet.

// Question 4
let p3 = {...p1};

// Question 5
p3.prix = 300;

// Question 6
console.log(p1);
console.log(p2);
console.log(p3);

// Question 7
console.log(p1 === p2);
console.log(p1 === p3);

// ============================
// Exercice 5
// ============================

console.log("Exercice 5");

let panier = [
    {id: 1, nom: "Clavier", prix: 250},
    {id: 2, nom: "Souris", prix: 150},
    {id: 3, nom: "Ecran", prix: 1800}
];

// Question 1
console.log(panier.length);

// Question 2
console.log(panier[0]);
console.log(panier[panier.length - 1]);

// Question 3
panier.push({
    id: 4,
    nom: "Casque",
    prix: 350
});

// Question 4
panier.unshift({
    id: 5,
    nom: "Webcam",
    prix: 400
});

// Question 5
panier.pop();

// Question 6
panier.shift();

// Question 7
panier.splice(1, 1);

// Question 8
panier.reverse();
console.log(panier.map(p => ({...p})));

// Question 9
let copiePanier = [...panier];

// Question 10
copiePanier[0].prix = 2000;

console.log("Panier original :");
console.log(panier);

console.log("Copie du panier :");
console.log(copiePanier);