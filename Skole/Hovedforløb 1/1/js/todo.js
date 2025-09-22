const form = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Hent gemte opgaver fra localStorage eller lav tom liste
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Funktion til at vise opgaver på siden
function renderTasks() {
  taskList.innerHTML = ""; // Det her rydder liste
  tasks.forEach((task, index) => {
    let li = document.createElement("li");
    li.textContent = task.text;

    // Slet-knap
    let btn = document.createElement("button");
    btn.textContent = "❌";
    btn.style.marginLeft = "10px";
    btn.onclick = () => {
      tasks.splice(index, 1); // Det her fjerner fra array
      localStorage.setItem("tasks", JSON.stringify(tasks)); // gem igen
      renderTasks();
    };

    li.appendChild(btn);
    taskList.appendChild(li);
  });
}

// Når brugeren tilføjer en opgave
form.addEventListener("submit", function(event) {
  event.preventDefault();

  let newTask = {
    text: taskInput.value,
    done: false
  };

  tasks.push(newTask); // tilføj til array
  localStorage.setItem("tasks", JSON.stringify(tasks)); // gem i localStorage
  taskInput.value = ""; // ryd felt
  renderTasks(); // opdater visning
// Knap til ny liste 
  const btn = document.getElementById("nyListeBtn");
  const container = document.getElementById("listeContainer");
  
  btn.addEventListener("click", () => {
    // Opret en ny liste
    const nyListe = document.createElement("ul");

    // Tilføj nogle elementer til listen
    for (let i = 1; i <= 3; i++) {
      const li = document.createElement("li");
      li.textContent = `Liste item ${i}`;
      nyListe.appendChild(li);
    }

    // Tilføj listen til containeren
    container.appendChild(nyListe);
  });


// Første gang siden loader → vis gemte opgaver
renderTasks();})
