function makeChanges() {
    let name = document.getElementById("uName").value;
    let message = document.getElementById("uMessage").value;
    let color = document.getElementById("uBgColor").value;
    if (name) {
        sayHello.innerHTML = "Hello " + name + "!";
    }
    if (message) {
        briefMessage.innerHTML = message;
    }
    if (color) {
        // document.documentElement.style.backgroundColor = color;
        // body.style.backgroundColor = color;
        document.body.style.backgroundColor = color;
    }
    // console.log(message);
}

let itemList = [];
function todoAdd() {
    let item = document.getElementById("addTask").value;
    addTask.value = "";
    itemList.push("<li>" + item + "&nbsp;&nbsp;" + "<input type='checkbox'/>" + "</li>");
    todoList.innerHTML = itemList.join(""); // join fixed the comma issue

    // console.log(item);
    // console.table(itemList);
}
