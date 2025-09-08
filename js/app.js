const API_URL =
  "https://68bb0fd484055bce63f10ca4.mockapi.io/api/v1/dispositivos_IoT";

// Referencias a elementos
const form = document.getElementById("iotForm");
const registrosTable = document.querySelector("#registrosTable tbody");
const ultimoStatusDiv = document.querySelector("#ultimoStatus span");

// Cargar registros al iniciar
document.addEventListener("DOMContentLoaded", cargarRegistros);

// Manejar formulario
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nuevoRegistro = {
    name: document.getElementById("name").value,
    status: document.getElementById("status").value,
    ip: document.getElementById("ip").value,
    date: new Date().toLocaleString("es-MX", {
      timeZone: "America/Mexico_City",
    }),
  };

  try {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevoRegistro),
    });

    form.reset();
    cargarRegistros();
  } catch (error) {
    console.error("Error al guardar:", error);
  }
});

// Función para cargar registros
async function cargarRegistros() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    registrosTable.innerHTML = "";
    data.slice(-10).forEach((registro) => {
      registrosTable.innerHTML += `
        <tr>
          <td>${registro.id}</td>
          <td>${registro.name}</td>
          <td>${registro.status}</td>
          <td>${registro.ip}</td>
          <td>${registro.date}</td>
        </tr>
      `;
    });

    // Último status
    if (data.length > 0) {
      ultimoStatusDiv.textContent = data[data.length - 1].status;
    } else {
      ultimoStatusDiv.textContent = "N/A";
    }
  } catch (error) {
    console.error("Error al cargar registros:", error);
  }
}
