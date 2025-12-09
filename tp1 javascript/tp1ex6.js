class Etudiant {
    constructor(nom, note) {
        this.nom = nom;
        this.note = note;
    }
    getMention() {
        if (this.note >= 16) {
            return "Très bien";
        } else if (this.note >= 14) {
            return "Bien";
        }
        else if (this.note >= 10) {
            return "Passable";
        }
        else {
            return "Echec";
        }
    }
}
let etudiant1 = new Etudiant("Rayen", 18);
console.log(etudiant1.nom + " a la mention: " + etudiant1.getMention());
let etudiant2 = new Etudiant("Taki", 12);
console.log(etudiant2.nom + " a la mention: " + etudiant2.getMention());
let etudiant3 = new Etudiant("Lina", 8);
console.log(etudiant3.nom + " a la mention: " + etudiant3.getMention());
