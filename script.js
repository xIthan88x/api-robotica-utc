const API = "http://localhost:3000/tareas";

async function obtenerTareas() {
    const res = await fetch(API);
    const data = await res.json();

    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    data.forEach(t => {
        const li = document.createElement("li");

        li.innerHTML = `
            ${t.titulo} - ${t.estado}
            <button onclick="completar(${t.id})">✔</button>
            <button onclick="eliminar(${t.id})">❌</button>
        `;

        lista.appendChild(li);
    });
}

async function crearTarea() {
    const titulo = document.getElementById("titulo").value;
    const descripcion = document.getElementById("descripcion").value;

    await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ titulo, descripcion })
    });

    obtenerTareas();
}

async function completar(id) {
    await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ estado: "completada" })
    });

    obtenerTareas();
}

async function eliminar(id) {
    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    obtenerTareas();
}

obtenerTareas();