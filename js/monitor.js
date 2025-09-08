const API_URL =
  "https://68bb0fd484055bce63f10ca4.mockapi.io/api/v1/dispositivos_IoT";

const monitorTable = document.querySelector("#monitorTable tbody");
const ultimoStatusDiv = document.querySelector("#ultimoStatus span");

// Función para cargar registros
async function cargarRegistros() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    monitorTable.innerHTML = "";
    data.slice(-10).forEach((registro) => {
      monitorTable.innerHTML += `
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

// Polling cada 2 segundos
setInterval(cargarRegistros, 2000);
document.addEventListener("DOMContentLoaded", cargarRegistros);
