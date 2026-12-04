// Initialize AOS
AOS.init({
    duration: 800,
    once: true
});

// Function to format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Function to create blog card HTML
function createBlogCard(blog) {
    return `
        <article class="blog-card" data-aos="fade-up">
            <div class="blog-image">
                <img src="${blog.imageUrl || 'images/blog-placeholder.jpg'}" alt="${blog.title}">
            </div>
            <div class="blog-content">
                <div class="blog-meta">
                    <span><i class="fas fa-user"></i> ${blog.author}</span>
                    <span><i class="fas fa-calendar"></i> ${formatDate(blog.createdAt)}</span>
                </div>
                <h2>${blog.title}</h2>
                <p>${blog.content.substring(0, 150)}...</p>
                <div class="blog-tags">
                    ${blog.tags ? blog.tags.map(tag => `<span class="tag">${tag}</span>`).join('') : ''}
                </div>
                <a href="blog-post.html?id=${blog._id}" class="read-more">Read More</a>
            </div>
        </article>
    `;
}

// Function to show loading state
function showLoading() {
    const blogGrid = document.querySelector('.blog-grid');
    if (blogGrid) {
        blogGrid.innerHTML = `
            <div class="loading-message">
                <i class="fas fa-spinner fa-spin"></i>
                Loading blog posts...
            </div>
        `;
    }
}

// Function to show error message
function showError(message) {
    const blogGrid = document.querySelector('.blog-grid');
    if (blogGrid) {
        blogGrid.innerHTML = `
            <div class="error-message">
                <i class="fas fa-exclamation-circle"></i>
                ${message}
            </div>
        `;
    }
}

// Function to show no posts message
function showNoPosts() {
    const blogGrid = document.querySelector('.blog-grid');
    if (blogGrid) {
        blogGrid.innerHTML = `
            <div class="no-posts-message">
                <i class="fas fa-info-circle"></i>
                No blog posts available at the moment.
            </div>
        `;
    }
}

// Function to fetch and display blog posts
async function loadBlogPosts() {
    showLoading();
    
    try {
        console.log('Fetching blog posts...');
        const response = await fetch('/api/v1/blogs');
        console.log('Response status:', response.status);
        
        const data = await response.json();
        console.log('Response data:', data);
        
        const blogGrid = document.querySelector('.blog-grid');
        if (!blogGrid) {
            console.error('Blog grid element not found');
            return;
        }

        if (data.success) {
            if (data.data && data.data.length > 0) {
                blogGrid.innerHTML = data.data.map(blog => createBlogCard(blog)).join('');
                console.log(`Loaded ${data.data.length} blog posts`);
            } else {
                showNoPosts();
                console.log('No blog posts found');
            }
        } else {
            showError(data.message || 'Failed to load blog posts');
            console.error('API error:', data.message);
        }
    } catch (error) {
        showError('Error loading blog posts. Please try again later.');
        console.error('Error fetching blog posts:', error);
    }
}

// Load blog posts when the page loads
document.addEventListener('DOMContentLoaded', () => {
    console.log('Page loaded, initializing blog...');
    loadBlogPosts();
});

// Add some CSS for the messages
const style = document.createElement('style');
style.textContent = `
    .loading-message,
    .error-message,
    .no-posts-message {
        text-align: center;
        padding: 40px;
        margin: 20px;
        border-radius: 8px;
        font-size: 1.2em;
    }

    .loading-message {
        background: #f8f9fa;
        color: #666;
    }

    .error-message {
        background: #fff3f3;
        color: #dc3545;
    }

    .no-posts-message {
        background: #f8f9fa;
        color: #6c757d;
    }

    .loading-message i,
    .error-message i,
    .no-posts-message i {
        margin-right: 10px;
        font-size: 1.4em;
    }

    .blog-card {
        background: #fff;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        overflow: hidden;
        transition: transform 0.3s ease;
    }

    .blog-card:hover {
        transform: translateY(-5px);
    }
`;
document.head.appendChild(style);