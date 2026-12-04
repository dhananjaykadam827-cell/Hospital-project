// Function to format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Function to get URL parameters
function getUrlParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// Function to load and display blog post
async function loadBlogPost() {
    const blogId = getUrlParam('id');
    if (!blogId) {
        showError('Blog post ID not found');
        return;
    }

    try {
        const response = await fetch(`/api/v1/blogs/${blogId}`);
        const data = await response.json();

        if (data.success && data.data) {
            const blog = data.data;
            const imageUrl = blog.imageUrl || (blog.image ? `/api/v1/blogs/image/${blog.image._id}` : 'images/blog-placeholder.jpg');
            
            document.getElementById('blogContent').innerHTML = `
                <h1 class="blog-title">${blog.title}</h1>
                <div class="blog-meta">
                    <span><i class="fas fa-user"></i> ${blog.author}</span>
                    <span><i class="fas fa-calendar"></i> ${formatDate(blog.createdAt)}</span>
                </div>
                <div class="blog-image">
                    <img src="${imageUrl}" alt="${blog.title}">
                </div>
                <div class="blog-text">
                    ${blog.content}
                </div>
                <div class="blog-tags">
                    ${blog.tags ? blog.tags.map(tag => `<span class="tag">${tag}</span>`).join('') : ''}
                </div>
            `;
        } else {
            showError('Blog post not found');
        }
    } catch (error) {
        console.error('Error loading blog post:', error);
        showError('Error loading blog post');
    }
}

// Function to show error message
function showError(message) {
    document.getElementById('blogContent').innerHTML = `
        <div class="error-message">
            <i class="fas fa-exclamation-circle"></i>
            ${message}
        </div>
    `;
}

// Load blog post when the page loads
document.addEventListener('DOMContentLoaded', loadBlogPost);
