//creating database structure

const db = new Dexie("ContactosDB");
db.version(1).stores({contactos: "++id, contacto"});

const form = document.querySelector("#new-task-form");
const nombreInput = document.querySelector("#nombre-input");
const telefonoInput = document.querySelector("#telefono-input");
const correoInput = document.querySelector("#correo-input");
const list_el = document.querySelector("#tabla-body");

//add todo
form.onsubmit = async (event) => {
    event.preventDefault();
    const nombre = nombreInput.value;
    const telefono = telefonoInput.value;
    const correo = correoInput.value;
    await db.contactos.add({nombre, telefono, correo});
    await getContactos();
    form.reset();
};

//display todo
const getContactos = async () => {
    const allContactos = await db.contactos.reverse().toArray();
    list_el.innerHTML = allContactos
        .map(
            (contacto) =>`
                        <tr>
                        <td scope="row">${contacto.nombre}</td>
                        <td>${contacto.telefono}</td>
                        <td>${contacto.correo}</td>
                        
                        <td>
                        <div class="actions">
                        <button class="delete" onclick="deleteContacto(event, ${contacto.id})">Delete</button>
                        </div>
                        </td>
                        </tr>
                
            `
        )
        .join("");
};
window.onload = getContactos;


//delete todo
const deleteContacto = async (event, id) => {
    await db.contactos.delete(id);
    await getContactos();
}


// Búsqueda dinámica
const inputBuscador = document.getElementById('inputBuscador');

inputBuscador.addEventListener('input', function() {
  const textoBusqueda = inputBuscador.value.toLowerCase();
  const filas = document.querySelectorAll('#tabla-body tr'); 

  filas.forEach(fila => {
    const textoFila = fila.textContent.toLowerCase();
    fila.style.display = textoFila.includes(textoBusqueda) ? '' : 'none';
  });
});

