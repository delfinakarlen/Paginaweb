
var horarios = [
    { dia: "Lunes",     hora: "10:00", tutor: "Prof. García",   libre: true  },
    { dia: "Lunes",     hora: "15:00", tutor: "Prof. López",    libre: true  },
    { dia: "Martes",    hora: "09:00", tutor: "Prof. García",   libre: false },
    { dia: "Martes",    hora: "18:00", tutor: "Prof. Martínez", libre: true  },
    { dia: "Miércoles", hora: "11:00", tutor: "Prof. López",    libre: true  },
    { dia: "Jueves",    hora: "14:00", tutor: "Prof. Martínez", libre: false },
    { dia: "Viernes",   hora: "10:00", tutor: "Prof. García",   libre: true  },
    { dia: "Viernes",   hora: "16:00", tutor: "Prof. López",    libre: true  }
];

var slotElegido = null;


// =====================
//  FUNCIÓN: VALIDAR LOGIN
// =====================
function validar() {
    var usu = document.getElementById("usuario").value;
    var clave = document.getElementById("clave").value;

    if (usu == "alumno" && clave == "1234") {
        window.location.href = "sistema.html";
    } else {
        document.getElementById("msg-login").textContent = "Usuario o clave incorrectos.";
    }
}

function limpiar() {
    document.getElementById("usuario").value = "";
    document.getElementById("clave").value = "";
    document.getElementById("msg-login").textContent = "";
}



function mostrarHorarios() {
    var grilla = document.getElementById("grilla-horarios");
    if (!grilla) return;

    grilla.innerHTML = "";

    for (var i = 0; i < horarios.length; i++) {
        var h = horarios[i];
        var slot = document.createElement("div");

        if (h.libre) {
            slot.className = "slot";
            slot.setAttribute("data-index", i);
            slot.onclick = function() { elegirSlot(this); };
        } else {
            slot.className = "slot ocupado";
        }

        slot.innerHTML =
            "<div class='slot-dia'>" + h.dia + "</div>" +
            "<div class='slot-hora'>" + h.hora + "</div>" +
            "<div class='slot-tutor'>" + h.tutor + "</div>" +
            (h.libre ? "" : "<div class='slot-ocupado-label'>OCUPADO</div>");

        grilla.appendChild(slot);
    }
}



function elegirSlot(elemento) {
    var todos = document.querySelectorAll(".slot");
    for (var i = 0; i < todos.length; i++) {
        todos[i].classList.remove("seleccionado");
    }
    elemento.classList.add("seleccionado");
    slotElegido = parseInt(elemento.getAttribute("data-index"));
}

function confirmarPedido() {
    var tema = document.getElementById("tema").value;
    var modalidad = document.getElementById("modalidad").value;
    var msg = document.getElementById("resultado-pedido");

    if (tema == "") {
        msg.textContent = "Tenés que elegir un tema.";
        msg.style.color = "red";
        return;
    }

    if (slotElegido === null) {
        msg.textContent = "Tenés que seleccionar un horario disponible.";
        msg.style.color = "red";
        return;
    }

    var h = horarios[slotElegido];

    document.getElementById("resumen-confirmacion").innerHTML =
        "<p><strong>Tema:</strong> " + tema + "</p>" +
        "<p><strong>Modalidad:</strong> " + modalidad + "</p>" +
        "<p><strong>Día:</strong> " + h.dia + "</p>" +
        "<p><strong>Hora:</strong> " + h.hora + "</p>" +
        "<p><strong>Tutor:</strong> " + h.tutor + "</p>";

    document.getElementById("panel-pedido").style.display = "none";
    document.getElementById("panel-confirmacion").style.display = "block";
}




function volverAPedido() {
    slotElegido = null;
    document.getElementById("resultado-pedido").textContent = "";
    document.getElementById("panel-confirmacion").style.display = "none";
    document.getElementById("panel-pedido").style.display = "block";
    mostrarHorarios();
}

window.onload = function() {
    mostrarHorarios();
};