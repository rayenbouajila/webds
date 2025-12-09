interface Livre {
    id: number;
    title: string;
    author: string;
    year: number;
    available: boolean;
}
class Library {
    livres: Livre[];
    constructor() {
        this.livres = [];
    }
    AjouterLivre(l: Livre) {
        this.livres.push(l);
    }
    RechercherLivre(l: Livre): number | null {
        for (let i = 0; i < this.livres.length; i++) {
            if (l.id === this.livres[i].id) {
                return i;
            }
        }
        return null;
    }
    RetirerLivre(l: Livre) {
        const rang = this.RechercherLivre(l);
        if (rang !== null) {
            this.livres.splice(rang, 1);
        }
    }
    EmprunterLivre(l: Livre) {
        const rang = this.RechercherLivre(l);
        if (rang !== null && this.livres[rang].available === true) {
            this.livres[rang].available = false;
        }
    }
    RendreLivre(l: Livre) {
        const rang = this.RechercherLivre(l);
        if (rang !== null && this.livres[rang].available === false) {
            this.livres[rang].available = true;
        }
    }
}
