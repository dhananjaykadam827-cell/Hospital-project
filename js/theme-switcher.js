// Theme Switcher Component
class ThemeSwitcher {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        // Create theme switcher button
        this.button = document.createElement('button');
        this.button.className = 'theme-switcher';
        this.button.innerHTML = this.getIcon();
        this.button.setAttribute('aria-label', 'Toggle theme');
        
        // Add to DOM
        document.body.appendChild(this.button);

        // Set initial theme
        this.setTheme(this.theme);

        // Add event listener
        this.button.addEventListener('click', () => this.toggleTheme());
    }

    getIcon() {
        return this.theme === 'dark' 
            ? '<i class="fas fa-sun"></i>'
            : '<i class="fas fa-moon"></i>';
    }

    setTheme(theme) {
        this.theme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        this.button.innerHTML = this.getIcon();
        
        const logo = document.getElementById('logo');
        if (logo) {
            logo.src = theme === 'dark' ? 'images/logo2.png' : 'images/logo.png';
        }
        // Update meta theme-color
        let metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (!metaThemeColor) {
            metaThemeColor = document.createElement('meta');
            metaThemeColor.name = 'theme-color';
            document.head.appendChild(metaThemeColor);
        }
        metaThemeColor.content = theme === 'dark' ? '#1a1a1a' : '#ffffff';
    }

    toggleTheme() {
        const newTheme = this.theme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
        
        // Add transition effect
        document.documentElement.classList.add('theme-transition');
        setTimeout(() => {
            document.documentElement.classList.remove('theme-transition');
        }, 300);
    }
}

// Initialize theme switcher when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ThemeSwitcher();
}); 