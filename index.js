let input = document.querySelector("#input");
let button = document.querySelectorAll("button");

button.forEach(element=>{
    element.addEventListener("click",(o)=>{
        console.log(o.target.textContent);
        if(o.target.textContent ==='c'){
            input.innerText='';
        }
        else if(o.target.textContent==='<'){
            input.innerText=input.innerText.slice(0,-1);
        }
        else if(o.target.textContent==='='){
            input.innerText=eval(input.innerText);
        }
        else{
            input.innerText += o.target.textContent;
        }
        input.scrollLeft = input.scrollWidth;
    })
   
})