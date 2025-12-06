function start(){
    const div = document.getElementById("div");
    const btn = document.getElementById("btn");

    btn.style.backgroundColor = "red";
    btn.innerText = "Stop";

    div.innerText = "This will make you fill some energy.";

    document.body.style.animation = "blue 0.45s infinite alternate";

    btn.onclick = () => {document.body.style.animation = ""; div.innerText = "Thank you using this website :)"; btn.hidden = true;};
}