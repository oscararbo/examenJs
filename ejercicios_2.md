# Ejercicios de closures (Parte 2)


## Primer ejercicio – Sistema de reservas (uso de closures + find/some/filter/map/reduce)

**De qué trata:** Vamos a simular el **gestor de reservas de salas** de una empresa. Mantendremos un listado privado de salas (nombre, capacidad y disponibilidad), y expondremos operaciones para añadir salas, buscarlas por nombre, filtrar por disponibilidad/capacidad, alternar disponibilidad y obtener un resumen con estadísticas.

### Estructura inicial
```javascript
function BookingManager() {
  let rooms = [
    { id: 1, name: "Room A", capacity: 6, available: true },
    { id: 2, name: "Room B", capacity: 10, available: false },
    { id: 3, name: "Room C", capacity: 4, available: true },
    { id: 4, name: "Room D", capacity: 12, available: true }
  ];

  // TODO: devolver objeto con las operaciones
}
```

### Operaciones a realizar
1. **addRoom(name, capacity, available)** → Añade una nueva sala al listado.  
2. **findRoomByName(name)** → Busca una sala por nombre (usa `find`).  
3. **filterAvailable(minCapacity)** → Muestra solo salas disponibles con `capacity >= minCapacity` (usa `filter`).  
4. **toggleAvailability(id)** → Cambia el estado `available` de una sala por `id` (usa `map`).  
5. **summary()** → Muestra cantidad total de salas, cuántas disponibles y la capacidad total acumulada (usa `reduce`).

---

## Segundo ejercicio – Carrito con cupones (closures + some/filter/map/reduce/toString)

**De qué trata:** Un **carrito de compra** sencillo con productos y cupones de descuento. Mantendremos los ítems y los cupones en estado privado. Se podrán añadir productos, asociar cupones (sin repetir), listar el carrito en una línea legible y calcular el total aplicando condiciones de envío/bonos.

### Estructura inicial
```javascript
function CartManager() {
  let items = [
    { sku: "A1", name: "Book", price: 15, qty: 1 },
    { sku: "B2", name: "Headset", price: 30, qty: 2 },
    { sku: "C3", name: "USB", price: 8, qty: 3 }
  ];
  let coupons = []; // strings

  // TODO: devolver objeto con las operaciones
}
```

### Operaciones a realizar
1. **addItem(sku, name, price, qty)** → Añade un ítem.  
2. **addCoupon(code)** → Agrega un cupón si no existe ya (comprueba con `some`).  
3. **list()** → Devuelve una cadena con todos los ítems en formato ``name x qty = subtotal`` (usa `map` + `toString` o `join`).  
4. **total()** → Calcula el total (`reduce`). Si existe `"SAVE10"` en los cupones, aplica 10% descuento. Si el total < 50, añade 5 de envío.  
5. **removeLowQty(minQty)** → Devuelve una vista con `qty >= minQty` (usa `filter`).

---

## Tercer ejercicio – Calendario de eventos (closures + find/filter/reverse/with)

**De qué trata:** Un **calendario corporativo** que gestiona reuniones y ceremonias. Permitirá añadir eventos, localizar uno por título, filtrar por día de la semana, ver la lista invertida (sin mutar el estado) y reemplazar un evento en una posición concreta sin afectar el original.

### Estructura inicial
```javascript
function EventManager() {
  let events = [
    { id: 1, title: "Sprint Planning", day: "Mon", active: true },
    { id: 2, title: "Demo",            day: "Fri", active: false },
    { id: 3, title: "Retrospective",   day: "Fri", active: true }
  ];

  // TODO: devolver objeto con las operaciones
}
```

### Operaciones a realizar
1. **addEvent(title, day, active)** → Añade un evento.  
2. **findByTitle(title)** → Busca evento por título (usa `find`).  
3. **filterByDay(day)** → Lista eventos por día (usa `filter`).  
4. **reverseView()** → Devuelve copia invertida del array (usa `reverse` en copia).  
5. **replaceAt(index, newEvent)** → Devuelve copia con evento reemplazado (usa `with`).

---

## Cuarto ejercicio – Analizador de logs (closures + map/reduce/some/find)

**De qué trata:** Un **analizador de logs** básico que clasifica líneas por nivel (`INFO`, `WARN`, `ERROR`), genera un informe de conteos, detecta rápidamente si hay errores y localiza la primera aparición de un nivel.

### Estructura inicial
```javascript
function LogAnalyzer() {
  let lines = [
    "INFO: Start",
    "WARN: Low memory",
    "INFO: Running",
    "ERROR: Crash"
  ];

  // TODO: devolver objeto con las operaciones
}
```

### Operaciones a realizar
1. **addLine(str)** → Añade línea.  
2. **report()** → Muestra conteo por nivel usando `map` + `reduce`.
3. **findFirst(level)** → Devuelve la primera línea con ese nivel (usa `find`).

---

## Quinto ejercicio – Biblioteca (closures + find/filter/map/every)

**De qué trata:** Un **gestor de biblioteca** para alta de libros, búsqueda por título, listado de disponibles, marcado masivo como disponibles y verificación de disponibilidad total.

### Estructura inicial
```javascript
function LibraryManager() {
  let books = [
    { id: 1, title: "Clean Code",       author: "Martin",  available: true  },
    { id: 2, title: "You Don't Know JS",author: "Simpson", available: false },
    { id: 3, title: "Eloquent JS",      author: "Haverbeke", available: true }
  ];

  // TODO: devolver objeto con las operaciones
}
```

### Operaciones a realizar
1. **addBook(title, author, available)** → Añade libro.  
2. **findByTitle(title)** → Busca libro por título (usa `find`).  
3. **filterAvailable()** → Lista libros disponibles (usa `filter`).  
4. **markAllAvailable()** → Devuelve copia con todos `available = true` (usa `map`).  
5. **allAvailable()** → Comprueba si todos están disponibles (usa `every`).

---

## Sexto ejercicio – Monitor de sensores (closures + map/reduce/some/every/reverse)

**De qué trata:** Un **monitor de sensores** de temperatura que permite agregar lecturas, calcular medias, generar vistas filtradas, comprobar límites, invertir la visualización y normalizar valores para análisis.

### Estructura inicial
```javascript
function SensorMonitor() {
  let readings = [22, 23, 25, 30, 28, 26]; // ºC

  // TODO: devolver objeto con las operaciones
}
```

### Operaciones a realizar
1. **addReading(value)** → Añade una lectura.  
2. **average()** → Media de lecturas (usa `reduce`).
3. **anyOver(limit)** → ¿Alguna lectura supera `limit`? (usa `some`).
4. **allWithin(min, max)** → ¿Todas dentro del rango? (usa `every`).
5. **reverseView()** → Copia invertida (usa `reverse`).
6. **normalize(offset)** → Crea copia sumando `offset` a cada lectura (usa `map`).

---

## Séptimo ejercicio – Gestión de estudiantes y notas (closures + find/map/reduce/some)

**De qué trata:** Un **módulo académico** para gestionar estudiantes y sus calificaciones: alta, búsqueda, cálculo de medias, cuadros de honor y detección de suspensos.

### Estructura inicial
```javascript
function StudentManager() {
  let students = [
    { id: 1, name: "Ana",  grades: [7, 8, 9] },
    { id: 2, name: "Luis", grades: [4, 5, 6] },
    { id: 3, name: "Sara", grades: [9, 9, 10] }
  ];

  // TODO: devolver objeto con las operaciones
}
```

### Operaciones a realizar
1. **addStudent(name, gradesArray)** → Añade estudiante.  
2. **findByName(name)** → Devuelve estudiante (usa `find`).  
3. **avg(name)** → Media de un estudiante (usa `reduce` sobre `grades`).  
4. **honorRoll(minAvg)** → Copia de estudiantes con media ≥ `minAvg` (usa `map` + `filter`).  
5. **anyFailing(max)** → ¿Algún estudiante con nota < `max`? (usa `some`).

---

## Octavo ejercicio – Soporte técnico (closures + find/some/map/filter/reduce)

**De qué trata:** Un **escritorio de soporte técnico** que permite gestionar tickets: alta, cierre, filtrado por estado, detección de tickets críticos abiertos, búsqueda por id y resumen por prioridad.

### Estructura inicial
```javascript
function TicketDesk() {
  let tickets = [
    { id: 1, title: "Printer error",   priority: "high",   open: true  },
    { id: 2, title: "Login fails",     priority: "medium", open: false },
    { id: 3, title: "Slow network",    priority: "high",   open: true  },
    { id: 4, title: "Keyboard broken", priority: "low",    open: true  }
  ];

  // TODO: devolver objeto con las operaciones
}
```

### Operaciones a realizar
1. **addTicket(title, priority)** → Añade ticket.  
2. **closeTicket(id)** → Cierra un ticket (`map`).  
3. **filterOpen()** → Lista tickets abiertos (`filter`).  
4. **hasHighPriorityOpen()** → Comprueba si hay abiertos de prioridad alta (`some`).  
5. **findById(id)** → Busca ticket (`find`).  
6. **summary(typePriority)** → Cuenta cuantos hay abiertos por prioridad (`reduce`).

---
Explicar