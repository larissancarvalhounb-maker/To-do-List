
window.onload = function () {

    var btnCriar = document.getElementById("button-addon2");

    btnCriar.addEventListener("click", addTask);

}

function addTask() {

    var inputElement = document.getElementById("input-task"); //é o campo inteiro
    var taskTitle = inputElement.value; //é o texto dentro dele.

    if (taskTitle === "") {
        window.alert("Este Campo Não Pode Estar Vazio");
    } else {

        var taskList = document.getElementById("task-list");//busca a lista 

        var newItem = document.createElement("li");//cria na li

        newItem.classList.add("list-group-item");//aqui tem algum problema que não tá pegando a config e pq nao salva de verdade??

        newItem.textContent = taskTitle;  

        taskList.appendChild(newItem);

        inputElement.value = "";
        inputElement.focus();
    }
}
