// Load links from localStorage on page load
document.addEventListener('DOMContentLoaded', displayLinks);

function addLink() {
    const name = document.getElementById('linkName').value.trim();
    const url = document.getElementById('linkUrl').value.trim();
    const description = document.getElementById('linkDescription').value.trim();

    if (!name || !url) {
        alert('Please enter both a name and a URL');
        return;
    }

    // Validate URL
    try {
        new URL(url);
    } catch {
        alert('Please enter a valid URL (starting with http:// or https://)');
        return;
    }

    // Get existing links from localStorage
    const links = JSON.parse(localStorage.getItem('links')) || [];
    links.push({ name, url, description });
    localStorage.setItem('links', JSON.stringify(links));

    // Clear inputs
    document.getElementById('linkName').value = '';
    document.getElementById('linkUrl').value = '';
    document.getElementById('linkDescription').value = '';

    // Refresh links display
    displayLinks();
}

function displayLinks() {
    const linksList = document.getElementById('linksList');
    const links = JSON.parse(localStorage.getItem('links')) || [];
    linksList.innerHTML = '';

    links.forEach((link, index) => {
        const linkDiv = document.createElement('div');
        linkDiv.className = 'list-group-item link-card card p-3 mb-3 shadow-sm';
        linkDiv.setAttribute('draggable', 'true');
        linkDiv.setAttribute('data-index', index);
        linkDiv.innerHTML = `
          <div class="d-flex justify-content-between align-items-start">
            <div>
              <a href="${link.url}" target="_blank" class="link-primary fw-semibold">${link.name}</a>
              <p class="text-muted mt-2 mb-0">${link.description || 'No description provided'}</p>
            </div>
            <div class="d-flex gap-2">
              <button 
                onclick="window.open('${link.url}', '_blank')" 
                class="btn btn-visit btn-sm text-white"
              >
                Visit
              </button>
              <button 
                onclick="deleteLink(${index})" 
                class="btn btn-danger btn-sm"
              >
                Delete
              </button>
            </div>
          </div>
        `;
        linksList.appendChild(linkDiv);
    });

    // Add drag and drop event listeners
    const linkItems = linksList.querySelectorAll('.link-card');
    linkItems.forEach(item => {
        item.addEventListener('dragstart', handleDragStart);
        item.addEventListener('dragover', handleDragOver);
        item.addEventListener('drop', handleDrop);
        item.addEventListener('dragend', handleDragEnd);
    });
}

function deleteLink(index) {
    const links = JSON.parse(localStorage.getItem('links')) || [];
    links.splice(index, 1);
    localStorage.setItem('links', JSON.stringify(links));
    displayLinks();
}

// Drag and Drop functions
let draggedItem = null;

function handleDragStart(e) {
    draggedItem = e.target;
    e.target.classList.add('dragging');
    e.dataTransfer.setData('text/plain', draggedItem.getAttribute('data-index'));
}

function handleDragOver(e) {
    e.preventDefault();
}

function handleDrop(e) {
    e.preventDefault();
    const draggedIndex = parseInt(e.dataTransfer.getData('text/plain'));
    const droppedIndex = parseInt(e.target.closest('.link-card').getAttribute('data-index'));

    if (draggedIndex !== droppedIndex) {
        const links = JSON.parse(localStorage.getItem('links')) || [];
        const [draggedLink] = links.splice(draggedIndex, 1);
        links.splice(droppedIndex, 0, draggedLink);
        localStorage.setItem('links', JSON.stringify(links));
        displayLinks();
    }
}

function handleDragEnd(e) {
    e.target.classList.remove('dragging');
    draggedItem = null;
}