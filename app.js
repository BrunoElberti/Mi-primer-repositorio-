const STORAGE_KEY = "lista-tareas";
const tareas = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
const input = document.getElementById("nueva-tarea");
const lista = document.getElementById("lista-tareas");
const btnAgregar = document.getElementById("agregar");

function guardar() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tareas));
}

function renderizar() {
  lista.innerHTML = "";
  tareas.forEach((tarea, i) => {
    const li = document.createElement("li");
    const check = document.createElement("span");
    check.className = "check";
    if (tarea.hecha) check.classList.add("checked");
    check.onclick = () => {
      tarea.hecha = !tarea.hecha;
      renderizar();
    };
    const texto = document.createElement("span");
    texto.textContent = tarea.texto;
    if (tarea.hecha) texto.className = "hecha";
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "✕";
    btnEliminar.onclick = () => {
      tareas.splice(i, 1);
      renderizar();
    };
    li.appendChild(check);
    li.appendChild(texto);
    li.appendChild(btnEliminar);
    lista.appendChild(li);
  });
  guardar();
}

btnAgregar.onclick = () => {
  const texto = input.value.trim();
  if (texto === "") return;
  tareas.push({ texto, hecha: false });
  input.value = "";
  renderizar();
};

renderizar();
