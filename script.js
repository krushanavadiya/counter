let count=0;
let p=document.querySelector("p")
let interval
p.style.whiteSpace = "pre-line"

interval=setInterval(() => {
    if(count==10){
        clearInterval(interval)
        interval=null
    }

    p.textContent = count + "\n";
    count++
}, 900);