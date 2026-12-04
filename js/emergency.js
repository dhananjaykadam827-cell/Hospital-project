// Initialize AOS
AOS.init({
    duration: 800,
    once: true
});

// Get form elements
const emergencyForm = document.getElementById('emergencyForm');
const submitBtn = emergencyForm.querySelector('button[type="submit"]');

// Function to show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 5 seconds
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Function to validate phone number
function validatePhone(phone) {
    const phoneRegex = /^\+?[\d\s-]{10,}$/;
    return phoneRegex.test(phone);
}

// Function to handle form submission
async function handleSubmit(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const location = document.getElementById('location').value;
    const message = document.getElementById('message').value;
    
    // Validate inputs
    if (name.length < 2) {
        showNotification('Please enter a valid name', 'error');
        return;
    }
    
    if (!validatePhone(phone)) {
        showNotification('Please enter a valid phone number', 'error');
        return;
    }
    
    if (location.length < 5) {
        showNotification('Please enter a valid location', 'error');
        return;
    }
    
    if (message.length < 10) {
        showNotification('Please provide more details about the emergency', 'error');
        return;
    }
    
    // Show loading state
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loading"></span> Sending...';
    submitBtn.disabled = true;
    
    try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Save to localStorage
        const emergencyMessages = JSON.parse(localStorage.getItem('emergencyMessages') || '[]');
        emergencyMessages.push({
            id: Date.now(),
            name,
            phone,
            location,
            message,
            timestamp: new Date().toISOString(),
            status: 'pending'
        });
        localStorage.setItem('emergencyMessages', JSON.stringify(emergencyMessages));
        
        // Show success message
        showNotification('Emergency message sent successfully! Our team will contact you shortly.');
        
        // Reset form
        emergencyForm.reset();
        
    } catch (error) {
        showNotification('Failed to send emergency message. Please try again.', 'error');
    } finally {
        // Reset button state
        submitBtn.innerHTML = originalBtnText;
        submitBtn.disabled = false;
    }
}

// Add form submit event listener
emergencyForm.addEventListener('submit', handleSubmit);

// Add hover effects to contact items
document.querySelectorAll('.contact-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateX(10px)';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateX(0)';
    });
});

// Add hover effects to service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// Add click effect to emergency button
document.querySelector('.emergency-btn').addEventListener('click', function(e) {
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
        this.style.transform = 'scale(1)';
    }, 100);
}); 