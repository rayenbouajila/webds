var x=10
let y=20
const z=30
{
    var x=40
    let y=50
    const z=60
    console.log(x) 
    console.log(y) 
    console.log(z) 
}
confirm("x="+x)
confirm("y="+y)  
confirm("z="+z) 
//si on fait z=70; on aura une erreur car on ne peut pas modifier une constante
