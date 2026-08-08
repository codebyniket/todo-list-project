var input = document.getElementById("task");

input.addEventListener("keypress", function(event)
{
    if(event.key == "Enter")
    {
        addTask();
    }
});

function addTask()
{
    var task = document.getElementById("task").value;

    if(task == "")
    {
        alert("Enter Task");
        return;
    }

    var li = document.createElement("li");

    li.innerHTML = task;

    var button = document.createElement("button");

    button.innerHTML = "Delete";

    button.onclick = function()
    {
        li.remove();
    };

    li.appendChild(button);

    document.getElementById("list").appendChild(li);

    document.getElementById("task").value = "";
}