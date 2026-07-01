let count=0;
let p=document.querySelector("p")
let interval
p.style.whiteSpace = "pre-line"
let st=document.querySelector(".st")
let end=document.querySelector(".end")

st.addEventListener("click",()=>{
    interval=setInterval(() => {
        p.textContent = count + "\n";
        count++
    }, 900);
})

end.addEventListener("click",()=>{
    count=0
    clearInterval(interval)
    interval=null
})
