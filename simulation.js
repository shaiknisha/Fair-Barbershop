let canvas, ctx;
let barbers = 0, chairs = 0, arrivalRate = 0, serviceTime = 0;
let customers = [], waitingQueue = [], cashierQueue = [];
let barberStatus = [], cashierStatus = null, log = [];
let arrivalInterval, serviceInterval, cashierInterval;

class Semaphore {
    constructor(count) {
        this.count = count;
        this.waiting = [];
    }

    async acquire() {
        if (this.count > 0) {
            this.count--;
        } else {
            await new Promise(resolve => this.waiting.push(resolve));
        }
    }

    release() {
        if (this.waiting.length > 0) {
            const resolve = this.waiting.shift();
            resolve();
        } else {
            this.count++;
        }
    }
}

let barberSemaphore, chairSemaphore, cashierSemaphore;

function startSimulation() {
    // Get input values
    barbers = parseInt(document.getElementById('barbers').value);
    chairs = parseInt(document.getElementById('chairs').value);
    arrivalRate = parseFloat(document.getElementById('arrivalRate').value) * 1000; // convert to milliseconds
    serviceTime = parseFloat(document.getElementById('serviceTime').value) * 1000; // convert to milliseconds

    // Initialize canvas and context
    canvas = document.getElementById('barbershopCanvas');
    ctx = canvas.getContext('2d');

    // Initialize barber status
    barberStatus = Array(barbers).fill(null);

    // Clear previous simulation data
    customers = [];
    waitingQueue = [];
    cashierQueue = [];
    log = [];
    document.getElementById('log').innerHTML = '';

    // Initialize semaphores
    barberSemaphore = new Semaphore(barbers);
    chairSemaphore = new Semaphore(chairs);
    cashierSemaphore = new Semaphore(1);

    // Start simulation
    document.getElementById('status').innerText = "Simulation running...";

    // Customer arrival simulation
    arrivalInterval = setInterval(() => {
        let customer = { id: customers.length + 1, arrivalTime: Date.now() };
        customers.push(customer);
        handleCustomerArrival(customer);
    }, arrivalRate);
}

function stopSimulation() {
    clearInterval(arrivalInterval);
    document.getElementById('status').innerText = "Simulation stopped.";
}

async function handleCustomerArrival(customer) {
    if (waitingQueue.length < chairs) {
        waitingQueue.push(customer);
        updateLog(`Customer ${customer.id} waits for space to enter shop.`);
        await chairSemaphore.acquire();
        
        updateLog(`Customer ${customer.id} waits for a seat on the sofa.`);
        await barberSemaphore.acquire();

        let barberIndex = barberStatus.findIndex(barber => barber === null);
        barberStatus[barberIndex] = customer;
        waitingQueue.shift();
        updateLog(`Customer ${customer.id} signals barber ${barberIndex + 1} that they are in the chair.`);
        updateGraphics();

        setTimeout(async () => {
            barberStatus[barberIndex] = null;
            barberSemaphore.release();
            chairSemaphore.release();

            updateLog(`Barber ${barberIndex + 1} signals customer ${customer.id} that haircut is complete.`);
            cashierQueue.push(customer);
            updateGraphics();

            await handleCustomerPayment(customer);
        }, serviceTime);
    } else {
        updateLog(`Customer ${customer.id} left, no available waiting chairs.`);
        updateGraphics();
    }
}

async function handleCustomerPayment(customer) {
    await cashierSemaphore.acquire();

    cashierStatus = customer;
    updateLog(`Customer ${customer.id} waits for a customer to pay.`);
    updateGraphics();

    setTimeout(() => {
        cashierStatus = null;
        cashierSemaphore.release();

        updateLog(`Customer ${customer.id} waits for a receipt for payment.`);
        cashierQueue.shift();
        updateLog(`Cashier signals customer ${customer.id} that payment has been accepted.`);
        updateGraphics();
    }, 2000); // Assume 2 seconds for payment processing
}

function updateGraphics() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw barbers
    for (let i = 0; i < barbers; i++) {
        ctx.fillStyle = barberStatus[i] ? 'red' : 'green';
        ctx.fillRect(50 + i * 100, 50, 50, 50);
        ctx.fillStyle = 'black';
        ctx.fillText(`Barber ${i + 1}`, 50 + i * 100, 120);
        if (barberStatus[i]) {
            ctx.fillText(`C${barberStatus[i].id}`, 50 + i * 100, 90);
        }
    }

    // Draw waiting queue (sofa queue)
    for (let i = 0; i < waitingQueue.length; i++) {
        ctx.fillStyle = 'blue';
        ctx.fillRect(50 + i * 60, 200, 50, 50);
        ctx.fillStyle = 'black';
        ctx.fillText(`C${waitingQueue[i].id}`, 50 + i * 60, 270);
    }

    // Draw cashier counter
    ctx.fillStyle = 'yellow';
    ctx.fillRect(650, 50, 100, 50);
    ctx.fillStyle = 'black';
    ctx.fillText('Cashier', 675, 120);
    if (cashierStatus) {
        ctx.fillText(`C${cashierStatus.id}`, 675, 90);
    }

    // Draw cashier queue
    for (let i = 0; i < cashierQueue.length; i++) {
        ctx.fillStyle = 'purple';
        ctx.fillRect(650, 150 + i * 60, 50, 50);
        ctx.fillStyle = 'black';
        ctx.fillText(`C${cashierQueue[i].id}`, 655, 220 + i * 60);
    }
}

function updateLog(message) {
    log.push(message);
    document.getElementById('log').innerHTML = log.join('<br>');
}
