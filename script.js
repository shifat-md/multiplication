let pistol = document.getElementById("pistol")

function naMta(){
    
    let content = "" ;
    for (let namta = 1; namta <=135; namta++) {
        content+=`<strong> multiplication of ${namta} </strong> <br>`
        
        for (let i = 1; i <=10; i++) {
            content+=`${namta} X ${i} = ${namta*i}`
            
            content += "<br>"; 
        }
        pistol.innerHTML = content;
    }
    
}
