function sayHello() {
    alert("Check");
}
function showInput() {
    const text = document.getElementById("userInput").value;
    document.getElementById("output").innerText = text;
}
document.getElementById("hoverText").onmouseover = function() {
    this.style.color = "blue";
};
