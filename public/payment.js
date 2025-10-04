// Get total from URL and takeaway time from localStorage
const total = new URLSearchParams(window.location.search).get('total') || '0.00';
const takeaway = localStorage.getItem('takeawayTime') || '--:--';

document.getElementById('total-amount').textContent = parseFloat(total).toFixed(2);
document.getElementById('takeaway-time').textContent = takeaway;

// Setup UPI details
const upiId = 'ritcanteen@upi'; // Change to your real UPI ID
const payeeName = 'RIT Canteen';
const transactionNote = 'Order Payment';

// Button click = generate QR
document.getElementById('generate-qr-btn').addEventListener('click', () => {
    const txnRef = 'TXN' + Date.now();

    // Create UPI URI
    const upiUri = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(payeeName)}&am=${total}&cu=INR&tr=${txnRef}&tn=${encodeURIComponent(transactionNote)}`;

    // Generate QR code using Google Chart API
    const qrImage = document.getElementById('qr-img');
    qrImage.src = `https://chart.googleapis.com/chart?cht=qr&chs=260x260&chl=${encodeURIComponent(upiUri)}`;
    qrImage.style.display = 'block';
});
