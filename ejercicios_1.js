//region 1
function createLoginSystem() {
    let attempts = 0;

    function login(username, password) {
        if (username === "user" && password === "pass") {
            attempts = 0;
            return "Inicio de sesión exitoso";
        } else {
            attempts++;
            return `Intento fallido ${attempts}`;
        }
    }

    return function(callback) {
        return function(username, password) {
            return callback(username, password);
        };
    }(login);
}

// Uso
const login = createLoginSystem();
console.log(login("user", "wrongpass"));
console.log(login("user", "pass"));
//endregion

//region 2
function createEmployeeManager() {
    const empleados = {};

    function busquedaEmpleado(id) {
        return empleados[id] || "Empleado no encontrado";
    }

    function modificarRol(id, nuevoRol) {
        if (empleados[id]) {
            empleados[id].rol = nuevoRol;
            return `Rol de ${id} modificado a ${nuevoRol}`;
        }
        return "Empleado no encontrado";
    }

    function mostrarEmpleados() {
        return Object.values(empleados);
    }

    function borrarEmpleado(id) {
        if (empleados[id]) {
            delete empleados[id];
            return `Empleado ${id} borrado`;
        }
        return "Empleado no encontrado";
    }

    function agregarEmpleado(id, nombre, rol) {
        empleados[id] = { nombre, rol };
        return `Empleado ${nombre} agregado`;
    }

    return {
        busquedaEmpleado,
        modificarRol,
        mostrarEmpleados,
        borrarEmpleado,
        agregarEmpleado
    };
}

// Uso
const empleadoManager = createEmployeeManager();
empleadoManager.agregarEmpleado("001", "Juan", "ADMIN");
empleadoManager.agregarEmpleado("002", "Ana", "EMPLEADO");
console.log(empleadoManager.mostrarEmpleados());
console.log(empleadoManager.busquedaEmpleado("001"));
console.log(empleadoManager.modificarRol("002", "ADMIN"));
console.log(empleadoManager.borrarEmpleado("001"));
//endregion

//region 3
function TareaManager() {
    let items = [
        { id: 1, title: "Tarea 1", done: true, priority: "high" },
        { id: 2, title: "Tarea 2", done: true, priority: "medium" },
        { id: 3, title: "Tarea 3", done: false, priority: "low" },
        { id: 4, title: "Tarea 4", done: true, priority: "high" },
    ];

    function addTarea(title, priority) {
        const newId = items.length ? items[items.length - 1].id + 1 : 1;
        items.push({ id: newId, title, done: false, priority });
    }

    function toggleDone(id) {
        const tarea = items.find(item => item.id === id);
        if (tarea) {
            tarea.done = !tarea.done;
        }
    }

    function filterTarea(done) {
        return items.filter(item => item.done === done);
    }

    function hayPrioridadAlta() {
        return items.some(item => item.priority === "high");
    }

    function findById(id) {
        return items.find(item => item.id === id);
    }

    return {
        addTarea,
        toggleDone,
        filterTarea,
        hayPrioridadAlta,
        findById,
    };
}

// Uso
const tareaManager = TareaManager();
tareaManager.addTarea("Tarea 5", "low");
console.log(tareaManager.filterTarea(false));
console.log(tareaManager.hayPrioridadAlta());
console.log(tareaManager.findById(2));
//endregion

//region 4
function Catalogo() {
    let productos = [
        { id: 1, name: "Ratón", price: 15, stock: 10 },
        { id: 2, name: "Teclado", price: 25, stock: 5 },
        { id: 3, name: "Monitor", price: 120, stock: 0 },
        { id: 4, name: "Nintendo", price: 399, stock: 2 },
    ];

    function aplicarIVA(porcentaje) {
        productos = productos.map(producto => ({
            ...producto,
            price: producto.price * (1 + porcentaje / 100)
        }));
    }

    function aplicarDescuento(precioMin, cantidad) {
        productos = productos.map(producto => {
            if (producto.price >= precioMin) {
                return { ...producto, price: producto.price - cantidad };
            }
            return producto;
        });
    }

    function reverseLista() {
        productos.reverse();
    }

    function mostrarProductos() {
        return productos;
    }

    return {
        aplicarIVA,
        aplicarDescuento,
        reverseLista,
        mostrarProductos,
    };
}

// Uso
const catalogo = Catalogo();
catalogo.aplicarIVA(21);
console.log(catalogo.mostrarProductos());
catalogo.aplicarDescuento(20, 5);
console.log(catalogo.mostrarProductos());
catalogo.reverseLista();
console.log(catalogo.mostrarProductos());
//endregion

//region 5
function Ranking() {
    let jugadores = [
        { id: 1, name: "Ana", score: 12, active: true },
        { id: 2, name: "Luis", score: 2, active: false },
        { id: 3, name: "Sandra", score: 10, active: false },
        { id: 4, name: "Emma", score: 15, active: true },
    ];

    function addScore(name, aumento) {
        const jugador = jugadores.find(j => j.name === name);
        if (jugador) {
            jugador.score += aumento;
        }
    }

    function top() {
        return jugadores.reduce((prev, current) => (prev.score > current.score) ? prev : current);
    }

    function activarJugadores(minScore) {
        jugadores.forEach(jugador => {
            jugador.active = jugador.score >= minScore;
        });
    }

    function findPlayer(name) {
        return jugadores.find(j => j.name === name);
    }

    return {
        addScore,
        top,
        activarJugadores,
        findPlayer,
    };
}

// Uso
const ranking = Ranking();
ranking.addScore("Ana", 5);
console.log(ranking.top());
ranking.activarJugadores(10);
console.log(ranking.findPlayer("Luis"));
//endregion