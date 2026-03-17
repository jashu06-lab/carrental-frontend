// Sample data
let cars = JSON.parse(localStorage.getItem('cars')) || [
    { id: 1, model: 'Toyota Camry', price: 50, image: 'https://via.placeholder.com/250x150?text=Toyota+Camry' },
    { id: 2, model: 'Honda Civic', price: 45, image: 'https://via.placeholder.com/250x150?text=Honda+Civic' },
    { id: 3, model: 'Ford Mustang', price: 80, image: 'https://via.placeholder.com/250x150?text=Ford+Mustang' }
];

let bookings = JSON.parse(localStorage.getItem('bookings')) || [];

// DOM elements
const carList = document.getElementById('car-list');
const carSelect = document.getElementById('car-select');
const bookingForm = document.getElementById('booking-form');
const addCarForm = document.getElementById('add-car-form');
const adminCarList = document.getElementById('admin-car-list');

// Load cars
function loadCars() {
    carList.innerHTML = '';
    carSelect.innerHTML = '<option value="">Select a car</option>';
    adminCarList.innerHTML = '';

    cars.forEach(car => {
        // Car list
        const carCard = document.createElement('div');
        carCard.className = 'car-card';
        carCard.innerHTML = `
            <img src="${car.image}" alt="${car.model}">
            <h3>${car.model}</h3>
            <p>$${car.price} per day</p>
        `;
        carList.appendChild(carCard);

        // Booking select
        const option = document.createElement('option');
        option.value = car.id;
        option.textContent = `${car.model} - $${car.price}/day`;
        carSelect.appendChild(option);

        // Admin list
        const adminCard = document.createElement('div');
        adminCard.className = 'car-card';
        adminCard.innerHTML = `
            <img src="${car.image}" alt="${car.model}">
            <h3>${car.model}</h3>
            <p>$${car.price} per day</p>
            <button onclick="deleteCar(${car.id})">Delete</button>
        `;
        adminCarList.appendChild(adminCard);
    });
}

// Delete car
function deleteCar(id) {
    cars = cars.filter(car => car.id !== id);
    localStorage.setItem('cars', JSON.stringify(cars));
    loadCars();
}

// Booking form submit
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const carId = parseInt(carSelect.value);
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const startDate = document.getElementById('start-date').value;
    const endDate = document.getElementById('end-date').value;

    const booking = { carId, name, email, startDate, endDate };
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));

    alert('Booking successful!');
    bookingForm.reset();
});

// Add car form submit
addCarForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const model = document.getElementById('car-model').value;
    const price = parseFloat(document.getElementById('car-price').value);
    const image = document.getElementById('car-image').value;

    const newCar = {
        id: Date.now(),
        model,
        price,
        image
    };
    cars.push(newCar);
    localStorage.setItem('cars', JSON.stringify(cars));
    loadCars();
    addCarForm.reset();
});

// Initialize
loadCars();