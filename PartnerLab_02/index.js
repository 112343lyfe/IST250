function makeChanges() {
    let name = document.getElementById("uName").value;
    let message = document.getElementById("uMessage").value;
    let colorNumber = document.getElementById("uBgColor").value;
    if (name) {
        sayHello.innerHTML = "Hello " + name + "!";
    }
    if (message) {
        briefMessage.innerHTML = message;
    }
    if (colorNumber) {
        var r = document.querySelector(':root');
        switch (colorNumber) {
            case "1":
                r.style.setProperty('--bgColor1', 'var(--option1)');
                r.style.setProperty('--bgColor2', 'var(--option1b)');
                r.style.setProperty('--defaultH1', 'var(--option1T)');
                break;
            case "2":
                r.style.setProperty('--bgColor1', 'var(--option2)');
                r.style.setProperty('--bgColor2', 'var(--option2b)');
                r.style.setProperty('--defaultH1', 'var(--option2T)');
                break;
            case "3":
                r.style.setProperty('--bgColor1', 'var(--option3)');
                r.style.setProperty('--bgColor2', 'var(--option3b)');
                r.style.setProperty('--defaultH1', 'var(--option3T)');
                break;
        }
    }
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
    // console.log(colorNumber);
}

let itemList = [];
function todoAdd() {
    let item = document.getElementById("addTask").value;
    addTask.value = "";
    itemList.push("<li>" + "&nbsp;&nbsp;" + item + "&nbsp;&nbsp;" + "<input type='checkbox'/>" + "</li>");
    todoList.innerHTML = itemList.join(""); // join fixed the comma issue

    // console.log(item);
    // console.table(itemList);
}
