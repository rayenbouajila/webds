const notes=[12,5,17,9,20];
let moyennes=notes.reduce((a,b)=>a+b,0)/notes.length;
console.log("Moyenne des notes: " + moyennes);
notes2=notes.sort((a,b)=>b-a);
console.log("Notes triées: " + notes);
console.log("notes sup a 10",notes2.filter(n=>n>=10));