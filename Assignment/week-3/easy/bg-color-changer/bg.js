// Function to change background color
function changeColor(color) {
    document.body.style.backgroundColor = color;
    if(color==="white"){
        document.getElementById("currentColor").textContent = "default";
    } else {
        document.getElementById("currentColor").textContent = color;

    }
}
// Function to add custom colors dynamically
function addCustomColor() {
    let colorInput = document.getElementById("colorInput").value;
    if (colorInput) {
        changeColor(colorInput);
        document.getElementById("colorInput").value = "";
    }
}