# Ejercicios de closures

### Primer ejercicio

Crearemos un sistema de inicio de sesión. Usaremos una función closure para llevar a cabo esta funcionalidad.

- Debemos de llevar la cuenta de los intentos de inicio de sesión que el usuario realice.
- Debemos de tener una función que sea login(username, password).
- Debemos de crear una función a la cual le ha de llegar un callback. Este callback será la función de login. Acto
  seguido, en esta función es donde se aumentarán los intentos de inicio de sesión (O se reiniciará el contador) si se
  identificó correctamente.

### Segundo ejercicio

Vamos a crear un sistema de gestión interna de una empresa. Dentro del closure tendremos un diccionario con diferentes
empleados.
Tendrá la siguiente estructura:

```
const empleados = {
    identificador: {
        nombre: "", rol: ""
    }, 
    identificador: {
        nombre: "", rol: ""
    },
    identificador: {
        nombre: "", rol: ""
    },
    
}
```

1. identificador => es un número o cadena de texto elegido por vosotros.
2. nombre => es el nombre del empleado
3. rol => es el rol del empleado en la empresa. (ADMIN | EMPLEADO)

Vamos a construir una estructura de busqueda de empleado por identificador, modificación de rol de un empleado, borrado
de un empleado, mostrar todos los empleados.

- busquedaEmpleado(id)
- modificarRol(id, nuevoRol)
- mostrarEmpleados()
- borrarEmpleado(id)



### Ejercicios

#### Gestor de tareas (uso de closures + filter/map/find/some.)

Crea una lista de tareas (un closure llamado TareaManager()) que contenga un item con la siguiente estructura:

```
let items = [
    {id: 1, title: "Tarea 1", done: true, priority: "high"},
    {id: 2, title: "Tarea 2", done: true, priority: "medium"},
    {id: 3, title: "Tarea 3", done: false, priority: "low"},
    {id: 4, title: "Tarea 4", done: true, priority: "high"},
]
```

Operaciones a realizar:

1. addTarea(title, priority) -> Añadir tareas a la lista items
2. toggleDone(id) -> Cambia al contrario el valor de done (true/false) del elemento con el ID que entra como parámetro
3. filterTarea(done) -> filtra y muestra las tareas que tengan el valor done como el parámetro que le llegue (
   true/false)
4. hayPrioridadAlta() -> Comprueba si en nuestra lista hay por lo menos alguna tarea con prioridad "high"
5. findById(id) -> Encuentra la tarea por ID

#### Catálogo con precios dinámicos (uso de closures + map/with/reverse)

```
let productos = [
    {id: 1, name: "Ratón", price: 15, stock: 10},
    {id: 2, name: "Teclado", price: 25, stock: 5},
    {id: 3, name: "Monitor", price: 120, stock: 0},
    {id: 4, name: "Nintendo", price: 399, stock: 2},
]
```

Operaciones a realizar:

1. aplicarIVA(porcentaje) -> Aplica IVA a todos los productos de mi lista, y asigna el nuevo precio con IVA Incl. a los
   productos
2. aplicarDescuento(precioMin, cantidad) -> Aplicar descuento a solo los productos que tengan un precio mínimo. asigna
   el nuevo precio con descuento.
3. reverseLista() -> Dale la vuelta al array productos.
4. mostrarProductos() -> Mostrar mi lista de productos. Úsala para ver todos los productos (y para comprobar que se
   invierte la lista)

#### Ranking con estado y reglas (closures + find/some/every/reduce)

Vamos a crear una lista de jugadores con una serie de datos. Los usaremos para ejecutar una serie de acciones:

```
let jugadores = [
    {id: 1, name: "Ana", score: 12, active: true},
    {id: 2, name: "Luis", score: 2, active: false},
    {id: 3, name: "Sandra", score: 10, active: false},
    {id: 4, name: "Emma", score: 15, active: true},
]
```

Operaciones a realizar:

1. addScore(name, aumento) -> buscar un elemento, si coincide, suma aumento al score.
2. top() -> muestra por pantalla el jugador con el score más alto.
3. activarJugadores(minScore) -> Todos los jugadores que superen el score minScore tienen que cambiar el estado de
   active a true. Los demás, pasan a false.
4. findPlayer(name) -> Encuentra a un jugador por nombre.
Explicar