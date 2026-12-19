# Fair Barbershop Problem Simulation

## Project Overview

The Fair Barbershop Problem Simulation is an interactive web-based application that demonstrates process synchronization, concurrency management and resource allocation using the classical Barbershop Problem in Operating Systems.

The application simulates a barbershop environment where multiple customers compete for limited waiting chairs, available barbers and a shared cashier. JavaScript-based semaphores coordinate resource access and manage customer queues.

The simulation provides real-time graphical visualization and activity logs to help users understand synchronization concepts through practical scenarios.

## Key Features

- **Interactive Simulation:** Configure the number of barbers, waiting chairs, customer arrival intervals and service duration.
- **Semaphore Implementation:** Custom semaphore class for managing shared resources.
- **Customer Queue Management:** Uses FIFO queues to coordinate waiting customers.
- **Resource Allocation:** Manages barber availability, waiting chairs and cashier access.
- **Real-Time Visualization:** Displays customer movement and resource availability using HTML5 Canvas.
- **Asynchronous Programming:** Implements JavaScript Promises, async/await and timers.
- **Payment Processing:** Simulates customer payments through a shared cashier.
- **Activity Logging:** Displays customer arrivals, waiting events, haircut completion and payment activities.
- **Simulation Controls:** Provides start and stop controls for customer arrivals.
- **Capacity Management:** Simulates customers leaving when waiting space is unavailable.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Web application structure |
| CSS3 | User interface design and styling |
| JavaScript | Simulation logic and event handling |
| HTML5 Canvas | Real-time graphical visualization |
| JavaScript Promises | Asynchronous resource coordination |
| Semaphores | Process synchronization |
| FIFO Queues | Customer scheduling |

## Operating System Concepts

The project demonstrates the following fundamental concepts:

- Process synchronization
- Concurrency management
- Mutual exclusion
- Semaphore operations
- Shared resource allocation
- First-In, First-Out scheduling
- Asynchronous task execution
- Critical section management

## Simulation Workflow

1. Customers arrive at configurable time intervals.
2. Customers enter the waiting queue when space is available.
3. Customers wait for an available barber.
4. A barber provides service for the configured duration.
5. After completing the haircut, the customer proceeds to the cashier queue.
6. The cashier processes payments one customer at a time.
7. Customers leave after payment completion.

## Visualization Guide

| Colour | Representation |
|---|---|
| Green | Available barber |
| Red | Busy barber |
| Blue | Waiting customers |
| Yellow | Cashier counter |
| Purple | Customers waiting for payment |

## Project Structure

| File | Description |
|---|---|
| index.html | Main webpage and simulation controls |
| index.css | Layout and visual styling |
| simulation.js | Semaphore implementation, simulation logic and graphical visualization |

## How to Run

1. Clone or download the repository.
2. Extract the project files into a single folder.
3. Open index.html in a modern web browser.
4. Enter the required simulation parameters.
5. Click Start Simulation.
6. Observe the graphical visualization and activity logs.
7. Click Stop Simulation to stop new customer arrivals.

No external libraries, database or backend server are required.

## Example Configuration

| Parameter | Example Value |
|---|---|
| Number of Barbers | 3 |
| Number of Chairs | 5 |
| Customer Arrival Interval | 2 seconds |
| Service Time | 5 seconds |
| Payment Processing Time | 2 seconds |

## Learning Outcomes

- Understanding Operating System synchronization concepts.
- Implementing custom semaphores using JavaScript.
- Managing concurrent operations and shared resources.
- Developing interactive web applications.
- Implementing asynchronous programming techniques.
- Visualizing algorithms using HTML5 Canvas.
- Applying queue-based scheduling techniques.

## Future Enhancements

- Customer waiting-time analytics.
- Barber utilization statistics.
- Multiple cashier counters.
- Configurable scheduling algorithms.
- Improved animations and responsive design.
- Performance comparison between scheduling techniques.
- Complete simulation reset and cancellation controls.

## Project Type

Collaborative academic project focused on Operating Systems, process synchronization and web application development.

## Contributor

**S Nisha Thabassum**

Developed as part of a collaborative academic team project.
