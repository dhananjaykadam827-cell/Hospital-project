// Notification System
class NotificationSystem {
    constructor() {
        this.container = this.createContainer();
        this.notifications = [];
        this.maxNotifications = 5;
        this.init();
    }

    init() {
        // Add container to DOM
        document.body.appendChild(this.container);

        // Initialize Socket.IO listeners
        this.initSocketListeners();
    }

    createContainer() {
        const container = document.createElement('div');
        container.className = 'notification-container';
        return container;
    }

    initSocketListeners() {
        // Handle real-time notifications
        socket.on('notification', (data) => {
            this.show(data.type, data.message);
        });

        // Handle appointment updates
        socket.on('appointmentUpdate', (data) => {
            if (data.userId === currentUserId) {
                this.show('info', `Your appointment with ${data.doctorName} has been ${data.status}`);
            }
        });

        // Handle emergency alerts
        socket.on('emergencyAlert', (data) => {
            this.show('emergency', `Emergency Alert: ${data.message}`);
            this.playEmergencySound();
        });
    }

    show(type, message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${this.getIcon(type)}"></i>
                <p>${this.escapeHtml(message)}</p>
            </div>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        `;

        // Add to container
        this.container.appendChild(notification);

        // Handle close button
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => this.remove(notification));

        // Auto-remove after delay
        setTimeout(() => {
            this.remove(notification);
        }, 5000);

        // Update notifications array
        this.notifications.push(notification);
        if (this.notifications.length > this.maxNotifications) {
            this.remove(this.notifications.shift());
        }

        // Add show animation
        requestAnimationFrame(() => {
            notification.classList.add('show');
        });
    }

    remove(notification) {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
            this.notifications = this.notifications.filter(n => n !== notification);
        }, 300);
    }

    getIcon(type) {
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle',
            emergency: 'fa-ambulance'
        };
        return icons[type] || 'fa-bell';
    }

    playEmergencySound() {
        const audio = new Audio('sounds/emergency.mp3');
        audio.play().catch(error => {
            console.warn('Could not play emergency sound:', error);
        });
    }

    escapeHtml(unsafe) {
        return unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
}

// Initialize notification system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new NotificationSystem();
}); 