function makeChanges() {
    let name = document.getElementById("uName").value;
    let message = document.getElementById("uMessage").value;
    let color = document.getElementById("uBgColor").value;
    if (name) {
        sayHello.innerHTML = "Hello " + name +"!";
    }
    if (message) {
    briefMessage.innerHTML = message;
    }
    if (color) {
    document.documentElement.style.backgroundColor = color;
    }
    // console.log(message);
}