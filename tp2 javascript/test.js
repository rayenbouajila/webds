console.log("bonjour!")
var liste_tache=new Array();
var ajouter_btn=document.getElementById("ajouter");
var nom_tache=document.getElementById("tache");
var liste= document.getElementById("taches");
var tachestermines=document.getElementById("tachestermines");
var tachesencours=document.getElementById("tachesencours");

ajouter_btn.addEventListener("click",function(){
        ajouterTache(nom_tache.value)
        afficherTaches();
        nom_tache.value="";
        sauvegarder();
    }  

)
function ajouterTache(i){
    if (i!=""){
        tache={"name":i,"etat":1}
        liste_tache.push(tache)
        console.log(liste_tache)
    }
    else{
        console.log("tache vide!")
    }
    sauvegarder();
}
function afficherTaches(){
    liste.innerHTML="";
    var tt=0;
    var tec=0;
    for(var i=0;i<liste_tache.length;i++){
        if (liste_tache[i]["etat"]==1){
        liste.innerHTML+=`<li>${liste_tache[i]["name"]}</li> <button id="ajouter" onclick="supprimerTache(${i})">Supprimer</button>
         <button id="ajouter" onclick="terminerTache(${i})">Terminer</button>
         <button id="ajouter" onclick="supprimerTtache()">Supprimer tout</button>`;
        tec++;
        }
        else{
        liste.innerHTML+=`<li style="text-decoration:line-through">${liste_tache[i]["name"]}</li> <button id="ajouter" onclick="supprimerTache(${i})">Supprimer</button>
        <button id="ajouter" onclick="terminerTache(${i})">Terminer</button>
        <button id="ajouter" onclick="supprimerTtache()">Supprimer tout</button> `;
        tt++;
        }
    }
    tachesencours.innerText=tec;
    tachestermines.innerText=tt;
}
function supprimerTache(i){
    liste_tache.splice(i,1);
    afficherTaches();
    sauvegarder();
}
function supprimerTtache(){
    liste_tache=[];
    afficherTaches();
    sauvegarder();
}
function terminerTache(i){
    liste_tache[i]["etat"]=0
    afficherTaches();    
    sauvegarder();
}   
function sauvegarder(){
    localStorage.setItem("liste_tache",JSON.stringify(liste_tache));
}
function charger(){
    let taches = localStorage.getItem("liste_tache")
    if (taches){
        liste_tache=JSON.parse(taches);
        afficherTaches();
    }
}
charger()