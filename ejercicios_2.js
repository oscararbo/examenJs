//region 1
function BookingManager() {
    let rooms = [
        { id: 1, name: "Room A", capacity: 6, available: true },
        { id: 2, name: "Room B", capacity: 10, available: false },
        { id: 3, name: "Room C", capacity: 4, available: true },
        { id: 4, name: "Room D", capacity: 12, available: true }
    ];

    function addRoom(name, capacity, available) {
        const newRoom = {
            id: rooms.length + 1,
            name,
            capacity,
            available
        };
        rooms.push(newRoom);
    }

    function findRoomByName(name) {
        return rooms.find(room => room.name === name);
    }

    function filterAvailable(minCapacity) {
        return rooms.filter(room => room.available && room.capacity >= minCapacity);
    }

    function toggleAvailability(id) {
        rooms = rooms.map(room => {
            if (room.id === id) {
                return { ...room, available: !room.available };
            }
            return room;
        });
    }

    function summary() {
        const totalRooms = rooms.length;
        const availableRooms = rooms.filter(room => room.available).length;
        const totalCapacity = rooms.reduce((acc, room) => acc + room.capacity, 0);
        return { totalRooms, availableRooms, totalCapacity };
    }

    return {
        addRoom,
        findRoomByName,
        filterAvailable,
        toggleAvailability,
        summary
    };
}

// Uso
const bookingManager = BookingManager();
bookingManager.addRoom("Room E", 8, true);
console.log(bookingManager.findRoomByName("Room A"));
console.log(bookingManager.filterAvailable(5));
bookingManager.toggleAvailability(2);
console.log(bookingManager.summary());
//endregion

//region 2
function CartManager() {
    let items = [
        { sku: "A1", name: "Book", price: 15, qty: 1 },
        { sku: "B2", name: "Headset", price: 30, qty: 2 },
        { sku: "C3", name: "USB", price: 8, qty: 3 }
    ];
    let coupons = [];

    function addItem(sku, name, price, qty) {
        items.push({ sku, name, price, qty });
    }

    function addCoupon(code) {
        if (!coupons.some(coupon => coupon === code)) {
            coupons.push(code);
        }
    }

    function list() {
        return items.map(item => `${item.name} x ${item.qty} = $${item.price * item.qty}`).join(", ");
    }

    function total() {
        let total = items.reduce((acc, item) => acc + item.price * item.qty, 0);
        if (coupons.includes("SAVE10")) {
            total *= 0.9;
        }
        if (total < 50) {
            total += 5;
        }
        return total;
    }

    function removeLowQty(minQty) {
        return items.filter(item => item.qty >= minQty);
    }

    return {
        addItem,
        addCoupon,
        list,
        total,
        removeLowQty
    };
}

// Uso
const cartManager = CartManager();
cartManager.addItem("D4", "Mouse", 20, 1);
cartManager.addCoupon("SAVE10");
console.log(cartManager.list());
console.log(cartManager.total());
console.log(cartManager.removeLowQty(2));
//endregion

//region 3
function EventManager() {
    let events = [
        { id: 1, title: "Sprint Planning", day: "Mon", active: true },
        { id: 2, title: "Demo", day: "Fri", active: false },
        { id: 3, title: "Retrospective", day: "Fri", active: true }
    ];

    function addEvent(title, day, active) {
        const newEvent = { id: events.length + 1, title, day, active };
        events.push(newEvent);
    }

    function findByTitle(title) {
        return events.find(event => event.title === title);
    }

    function filterByDay(day) {
        return events.filter(event => event.day === day);
    }

    function reverseView() {
        return [...events].reverse();
    }

    function replaceAt(index, newEvent) {
        return events.map((event, i) => (i === index ? newEvent : event));
    }

    return {
        addEvent,
        findByTitle,
        filterByDay,
        reverseView,
        replaceAt
    };
}

// Uso
const eventManager = EventManager();
eventManager.addEvent("Team Building", "Wed", true);
console.log(eventManager.findByTitle("Demo"));
console.log(eventManager.filterByDay("Fri"));
console.log(eventManager.reverseView());
console.log(eventManager.replaceAt(1, { id: 2, title: "New Demo", day: "Fri", active: true }));
//endregion

//region 4
function LogAnalyzer() {
    let lines = [
        "INFO: Start",
        "WARN: Low memory",
        "INFO: Running",
        "ERROR: Crash"
    ];

    function addLine(str) {
        lines.push(str);
    }

    function report() {
        const counts = lines.reduce((acc, line) => {
            const level = line.split(":")[0];
            acc[level] = (acc[level] || 0) + 1;
            return acc;
        }, {});
        return counts;
    }

    function findFirst(level) {
        return lines.find(line => line.startsWith(level));
    }

    return {
        addLine,
        report,
        findFirst
    };
}

// Uso
const logAnalyzer = LogAnalyzer();
logAnalyzer.addLine("ERROR: Network failure");
console.log(logAnalyzer.report());
console.log(logAnalyzer.findFirst("WARN"));
//endregion

//region 5
function LibraryManager() {
    let books = [
        { id: 1, title: "Clean Code", author: "Martin", available: true },
        { id: 2, title: "You Don't Know JS", author: "Simpson", available: false },
        { id: 3, title: "Eloquent JS", author: "Haverbeke", available: true }
    ];

    function addBook(title, author, available) {
        const newBook = { id: books.length + 1, title, author, available };
        books.push(newBook);
    }

    function findByTitle(title) {
        return books.find(book => book.title === title);
    }

    function filterAvailable() {
        return books.filter(book => book.available);
    }

    function markAllAvailable() {
        return books.map(book => ({ ...book, available: true }));
    }

    function allAvailable() {
        return books.every(book => book.available);
    }

    return {
        addBook,
        findByTitle,
        filterAvailable,
        markAllAvailable,
        allAvailable
    };
}

// Uso
const libraryManager = LibraryManager();
libraryManager.addBook("The Pragmatic Programmer", "Hunt", true);
console.log(libraryManager.findByTitle("Clean Code"));
console.log(libraryManager.filterAvailable());
console.log(libraryManager.markAllAvailable());
console.log(libraryManager.allAvailable());
//endregion

//region 6
function SensorMonitor() {
    let readings = [22, 23, 25, 30, 28, 26];

    function addReading(value) {
        readings.push(value);
    }

    function average() {
        return readings.reduce((acc, reading) => acc + reading, 0) / readings.length;
    }

    function anyOver(limit) {
        return readings.some(reading => reading > limit);
    }

    function allWithin(min, max) {
        return readings.every(reading => reading >= min && reading <= max);
    }

    function reverseView() {
        return [...readings].reverse();
    }

    function normalize(offset) {
        return readings.map(reading => reading + offset);
    }

    return {
        addReading,
        average,
        anyOver,
        allWithin,
        reverseView,
        normalize
    };
}

// Uso
const sensorMonitor = SensorMonitor();
sensorMonitor.addReading(29);
console.log(sensorMonitor.average());
console.log(sensorMonitor.anyOver(27));
console.log(sensorMonitor.allWithin(20, 30));
console.log(sensorMonitor.reverseView());
console.log(sensorMonitor.normalize(2));
//endregion

//region 7
function StudentManager() {
    let students = [
        { id: 1, name: "Ana", grades: [7, 8, 9] },
        { id: 2, name: "Luis", grades: [4, 5, 6] },
        { id: 3, name: "Sara", grades: [9, 9, 10] }
    ];

    function addStudent(name, gradesArray) {
        const newStudent = { id: students.length + 1, name, grades: gradesArray };
        students.push(newStudent);
    }

    function findByName(name) {
        return students.find(student => student.name === name);
    }

    function avg(name) {
        const student = findByName(name);
        if (student) {
            return student.grades.reduce((acc, grade) => acc + grade, 0) / student.grades.length;
        }
        return null;
    }

    function honorRoll(minAvg) {
        return students.filter(student => avg(student.name) >= minAvg);
    }

    function anyFailing(max) {
        return students.some(student => student.grades.some(grade => grade < max));
    }

    return {
        addStudent,
        findByName,
        avg,
        honorRoll,
        anyFailing
    };
}

// Uso
const studentManager = StudentManager();
studentManager.addStudent("Pedro", [6, 7, 8]);
console.log(studentManager.findByName("Luis"));
console.log(studentManager.avg("Ana"));
console.log(studentManager.honorRoll(8));
console.log(studentManager.anyFailing(5));
//endregion

//region 8
function TicketDesk() {
    let tickets = [
        { id: 1, title: "Printer error", priority: "high", open: true },
        { id: 2, title: "Login fails", priority: "medium", open: false },
        { id: 3, title: "Slow network", priority: "high", open: true },
        { id: 4, title: "Keyboard broken", priority: "low", open: true }
    ];

    function addTicket(title, priority) {
        const newTicket = { id: tickets.length + 1, title, priority, open: true };
        tickets.push(newTicket);
    }

    function closeTicket(id) {
        tickets = tickets.map(ticket => {
            if (ticket.id === id) {
                return { ...ticket, open: false };
            }
            return ticket;
        });
    }

    function filterOpen() {
        return tickets.filter(ticket => ticket.open);
    }

    function hasHighPriorityOpen() {
        return tickets.some(ticket => ticket.open && ticket.priority === "high");
    }

    function findById(id) {
        return tickets.find(ticket => ticket.id === id);
    }

    function summary(typePriority) {
        return tickets.reduce((acc, ticket) => {
            if (ticket.open && ticket.priority === typePriority) {
                acc++;
            }
            return acc;
        }, 0);
    }

    return {
        addTicket,
        closeTicket,
        filterOpen,
        hasHighPriorityOpen,
        findById,
        summary
    };
}

// Uso
const ticketDesk = TicketDesk();
ticketDesk.addTicket("Network issue", "high");
ticketDesk.closeTicket(1);
console.log(ticketDesk.filterOpen());
console.log(ticketDesk.hasHighPriorityOpen());
console.log(ticketDesk.findById(2));
console.log(ticketDesk.summary("high"));
//endregion
