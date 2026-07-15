let btn = document.getElementById("btn");

let image = document.getElementById("img");

let name = document.getElementById("name")

let para = document.querySelector("p")


async function eat() {
    let res = await fetch("https://api.github.com/users/nitishsamrat");
    let data = await res.json();
    console.log(data);
    image.src = data.avatar_url;
    name.innerHTML = data.name
    para.innerHTML = data.bio;
}

btn.addEventListener("click",()=>{
    eat();
})