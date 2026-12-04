// Check if user is logged in
function checkAuth() {
    const token = localStorage.getItem('adminToken');
    if (!token) {
        window.location.href = 'admin-login.html';
    }
}

// Handle logout
document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('adminToken');
    window.location.href = 'blog.html';
});

// Handle image preview
const imageInput = document.getElementById('image');
const imagePreview = document.getElementById('imagePreview');

imageInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            imagePreview.style.display = 'block';
            imagePreview.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
});

// Blog storage functions
function getBlogPosts() {
    return JSON.parse(localStorage.getItem('blogPosts') || '[]');
}

function saveBlogPosts(posts) {
    localStorage.setItem('blogPosts', JSON.stringify(posts));
}

// Handle form submission
const blogForm = document.getElementById('blogForm');

blogForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const imageFile = document.getElementById('image').files[0];
    
    try {
        // Convert image to base64
        const imageBase64 = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.readAsDataURL(imageFile);
        });

        // Create new blog post
        const newPost = {
            id: Date.now().toString(),
            title,
            description,
            imageUrl: imageBase64,
            date: new Date().toISOString(),
            author: 'Admin'
        };

        // Save to localStorage
        const posts = getBlogPosts();
        posts.unshift(newPost); // Add new post at the beginning
        saveBlogPosts(posts);
        
        showNotification('Blog post published successfully!', 'success');
        blogForm.reset();
        imagePreview.style.display = 'none';
        loadPublishedPosts();
    } catch (error) {
        showNotification(error.message, 'error');
    }
});

// Load published posts
function loadPublishedPosts() {
    const posts = getBlogPosts();
    const postsContainer = document.getElementById('publishedPosts');
    
    postsContainer.innerHTML = posts.map(post => `
        <div class="blog-item" data-aos="fade-up">
            <img src="${post.imageUrl}" alt="${post.title}">
            <div class="blog-content">
                <h4>${post.title}</h4>
                <p>${post.description.substring(0, 100)}...</p>
                <div class="blog-meta">
                    <span><i class="far fa-calendar"></i> ${new Date(post.date).toLocaleDateString()}</span>
                    <button onclick="deletePost('${post.id}')" class="delete-btn">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Delete blog post
function deletePost(postId) {
    if (confirm('Are you sure you want to delete this post?')) {
        try {
            const posts = getBlogPosts();
            const updatedPosts = posts.filter(post => post.id !== postId);
            saveBlogPosts(updatedPosts);
            
            showNotification('Blog post deleted successfully!', 'success');
            loadPublishedPosts();
        } catch (error) {
            showNotification(error.message, 'error');
        }
    }
}

// Show notification
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Initialize
checkAuth();
loadPublishedPosts(); 