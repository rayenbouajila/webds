let livre={
    titre:"Le Petit Prince",
    auteur:"Rayen Bouajila",
    annee:2025,
    getInfo(){
            return this.titre + " écrit par " + this.auteur + " en " + this.annee;
    }   
}
console.log(livre.getInfo());