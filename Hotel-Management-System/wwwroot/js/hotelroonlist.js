// Room data
const roomData = {
    standard: [
        { number: 101, price: 1500, status: 'available' },
        { number: 104, price: 1500, status: 'booked' },
        { number: 107, price: 1500, status: 'available' }
    ],
    deluxe: [
        { number: 102, price: 3000, status: 'booked' },
        { number: 105, price: 3000, status: 'available' }
    ],
    suite: [
        { number: 103, price: 5000, status: 'available' },
        { number: 106, price: 5000, status: 'available' },
        { number: 112, price: 5000, status: 'booked' }
    ]
};

// Render rooms
function renderRooms(type, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    roomData[type].forEach(room => {
        const div = document.createElement('div');
        div.className = `room ${room.status}`;
        div.dataset.number = room.number;
        div.dataset.type = type;
        div.innerHTML = `<div class="room-number">${room.number}</div><div class="room-price">₹${room.price}</div>`;
        container.appendChild(div);
    });
}

// Initial render
renderRooms('standard', 'standardRooms');
renderRooms('deluxe', 'deluxeRooms');
renderRooms('suite', 'suiteRooms');

// Click event
document.addEventListener('click', e => {
    const room = e.target.closest('.room');
    if (!room) return;
    const number = room.dataset.number;
    const type = room.dataset.type;
    const status = room.classList.contains('available') ? 'available' : 'booked';

    if (status === 'available') {
        alert(`✅ ${type.charAt(0).toUpperCase() + type.slice(1)} Room ${number} booked!`);
    } else {
        alert(`❌ Room ${number} is already booked`);
    }
});