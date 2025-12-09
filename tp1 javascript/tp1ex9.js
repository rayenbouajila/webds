async function fetchData() {
    try {
        for (let i=0;i<5;i++){        
            let res= await fetch('https://jsonplaceholder.typicode.com/posts/' + (i+1));        
            let data= await res.json();
            console.log(data);
        }
    } catch (error) {
        console.error('Error fetching data:', error);  
    }  
}
