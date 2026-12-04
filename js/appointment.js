// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    let selectedDepartment = 'Cardiology';  // Default department
    let selectedDoctor = null;
    let selectedDate = null;
    let selectedTime = null;
    let currentMonth = new Date().getMonth();
    let currentYear = new Date().getFullYear();

    // Get the notification modal elements
    const modal = document.getElementById('notificationModal');
    const closeBtn = modal.querySelector('.notification-close');

    // Close modal when clicking close button
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Show initial doctor group
    document.querySelector(`.doctor-group[data-department="${selectedDepartment}"]`).classList.add('active');

    // Doctor selection
    document.querySelectorAll('.doctor-card').forEach(card => {
        card.addEventListener('click', function() {
            // Remove active class from all doctor cards
            document.querySelectorAll('.doctor-card').forEach(dc => {
                dc.classList.remove('active');
            });
            // Add active class to clicked card
            this.classList.add('active');
            // Update selected doctor
            selectedDoctor = this.querySelector('h3').textContent;
        });
    });

    // Initialize form submission handler
    const appointmentForm = document.getElementById('appointmentForm');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                message: document.getElementById('message').value,
                department: selectedDepartment,
                doctor: selectedDoctor,
                // Convert date string to proper Date format
                date: new Date(`${currentYear}-${currentMonth + 1}-${selectedDate}`).toISOString(),
                time: selectedTime
            };

            // Validate required fields
            if (!formData.name || !formData.email || !formData.phone || !formData.department || !formData.doctor || !formData.date || !formData.time) {
                showNotification('Error!', 'Please fill in all required fields and select department, doctor, date, and time.', false);
                return;
            }

            try {
                const response = await fetch('http://localhost:8080/api/v1/appointments', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                const data = await response.json();

                if (response.ok) {
                    // Show success message
                    showNotification('Success!', 'Your appointment has been booked successfully!', true);
                    // Reset form
                    appointmentForm.reset();
                    // Reset selections
                    document.querySelectorAll('.appointment-card').forEach(card => {
                        card.classList.remove('active');
                    });
                    document.querySelectorAll('.calendar-days span').forEach(span => {
                        span.classList.remove('selected');
                    });
                    document.querySelectorAll('.time-slot').forEach(slot => {
                        slot.classList.remove('active');
                    });
                    document.querySelectorAll('.doctor-card').forEach(dc => {
                        dc.classList.remove('active');
                    });
                } else {
                    // Show error message
                    showNotification('Error!', data.message || 'Failed to book appointment', false);
                }
            } catch (error) {
                showNotification('Error!', 'Error connecting to server', false);
                console.error('Error:', error);
            }
        });
    }
});

// Function to show notifications
function showNotification(title, message, isSuccess = true) {
    const modal = document.getElementById('notificationModal');
    const titleElement = document.getElementById('notificationTitle');
    const messageElement = document.getElementById('notificationMessage');
    const iconElement = modal.querySelector('.notification-icon i');

    // Update content
    titleElement.textContent = title;
    messageElement.textContent = message;
    
    // Update icon and colors based on success/error
    if (isSuccess) {
        iconElement.className = 'fas fa-check-circle';
        iconElement.style.color = '#4CAF50';
    } else {
        iconElement.className = 'fas fa-exclamation-circle';
        iconElement.style.color = '#f44336';
    }

    // Show modal
    modal.style.display = 'flex';

    // Close modal when clicking close button
    const closeBtn = modal.querySelector('.notification-close');
    closeBtn.onclick = function() {
        modal.style.display = 'none';
    }

    // Close modal when clicking outside
    modal.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    }

    // Auto close after 5 seconds
    setTimeout(() => {
        if (modal.style.display === 'flex') {
            modal.style.display = 'none';
        }
    }, 5000);
} 