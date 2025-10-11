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
        document.documentElement.style.backgroundColor = color;
    }
    // console.log(message);
}

/* 
- Add "To Do List" functionality that allows the user to add "To Do" items using an additional text box and button.  Each "To Do" item should be stored as a list item inside of an ordered list. 
*/

// let itemList = [];
// need to prevent default action on Enter so it doesn't clear array.
function todoAdd() {
    let item = document.getElementById("addTask").value;
    addTask.value = "";
    // itemList.push("<li>" + item + "</li>"); // comma problem


   

    todoList.innerHTML = itemList;

    console.log(item);
    console.log(itemList);
}



// function addListItem() {
//     const ol = document.querySelector('ol');
//     const li = document.createElement('li');
//     li.textContent = 'New Item';
//     ol.appendChild(li);
// }
