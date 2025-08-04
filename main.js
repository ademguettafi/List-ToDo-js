let inpt = document.getElementById("inpt");
let btnAdd = document.getElementById("btnAdd");
let list = document.getElementById("list");

document.getElementById("inpt").addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    AddList();
  }
});

function AddList() {
  let taskk = inpt.value;

  if (taskk === "") {
    alert("entrer une valide tache");
    return;
  } else {
    let csc = document.createElement("div");
    let newTask = document.createElement("li");

    newTask.textContent = taskk;

    let boutonSupp = document.createElement("button");
    boutonSupp.textContent = "supprimer";

    csc.appendChild(newTask);
    csc.appendChild(boutonSupp);

    list.appendChild(csc);

    csc.classList.add("csc");

    boutonSupp.onclick = function () {
      list.removeChild(csc);
    };

    inpt.value = "";
   
  }
}
