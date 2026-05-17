const API_URL = 'http://localhost:5000/api';
let currentEditingId = null;

// DOM Elements
const contactForm = document.getElementById('contactForm');
const contactsList = document.getElementById('contactsList');
const searchInput = document.getElementById('searchInput');
const editModal = document.getElementById('editModal');
const editForm = document.getElementById('editForm');
const closeBtn = document.querySelector('.close');

// Event Listeners
contactForm.addEventListener('submit', addContact);
searchInput.addEventListener('input', filterContacts);
closeBtn.addEventListener('click', closeEditModal);
editForm.addEventListener('submit', updateContact);
window.addEventListener('click', (e) => {
    if (e.target === editModal) closeEditModal();
});

// Load contacts on page load
loadContacts();

async function loadContacts() {
    try {
        const response = await fetch(`${API_URL}/contacts`);
        if (!response.ok) throw new Error('Failed to load contacts');
        const contacts = await response.json();
        displayContacts(contacts);
    } catch (error) {
        console.error('Error loading contacts:', error);
        contactsList.innerHTML = '<p class="empty-message">Error loading contacts. Make sure the backend is running on port 5000.</p>';
    }
}

function displayContacts(contacts) {
    if (contacts.length === 0) {
        contactsList.innerHTML = '<p class="empty-message">No contacts yet. Add one to get started!</p>';
        return;
    }

    contactsList.innerHTML = contacts.map(contact => `
        <div class="contact-card">
            <div class="contact-info">
                <div class="contact-name">${escapeHtml(contact.name)}</div>
                <div class="contact-phone">📱 ${escapeHtml(contact.phone)}</div>
                ${contact.email ? `<div class="contact-email">📧 ${escapeHtml(contact.email)}</div>` : ''}
                ${contact.address ? `<div class="contact-address">📍 ${escapeHtml(contact.address)}</div>` : ''}
            </div>
            <div class="contact-actions">
                <button class="btn-edit" onclick="openEditModal('${contact._id}', '${escapeQuotes(contact.name)}', '${escapeQuotes(contact.phone)}', '${escapeQuotes(contact.email || '')}', '${escapeQuotes(contact.address || '')}')">Edit</button>
                <button class="btn-delete" onclick="deleteContact('${contact._id}')">Delete</button>
            </div>
        </div>
    `).join('');
}

async function addContact(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const address = document.getElementById('address').value.trim();

    if (!name || !phone) {
        alert('Please fill in name and phone number');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/contacts`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name,
                phone,
                email: email || undefined,
                address: address || undefined,
            }),
        });

        if (!response.ok) throw new Error('Failed to add contact');

        contactForm.reset();
        loadContacts();
    } catch (error) {
        console.error('Error adding contact:', error);
        alert('Failed to add contact. Check console for details.');
    }
}

function openEditModal(id, name, phone, email, address) {
    currentEditingId = id;
    document.getElementById('editName').value = name;
    document.getElementById('editPhone').value = phone;
    document.getElementById('editEmail').value = email;
    document.getElementById('editAddress').value = address;
    editModal.classList.add('show');
}

function closeEditModal() {
    editModal.classList.remove('show');
    currentEditingId = null;
    editForm.reset();
}

async function updateContact(e) {
    e.preventDefault();

    if (!currentEditingId) return;

    const name = document.getElementById('editName').value.trim();
    const phone = document.getElementById('editPhone').value.trim();
    const email = document.getElementById('editEmail').value.trim();
    const address = document.getElementById('editAddress').value.trim();

    if (!name || !phone) {
        alert('Please fill in name and phone number');
        return;
    }

    try {
        const response = await fetch(`${API_URL}/contacts/${currentEditingId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name,
                phone,
                email: email || undefined,
                address: address || undefined,
            }),
        });

        if (!response.ok) throw new Error('Failed to update contact');

        closeEditModal();
        loadContacts();
    } catch (error) {
        console.error('Error updating contact:', error);
        alert('Failed to update contact. Check console for details.');
    }
}

async function deleteContact(id) {
    if (!confirm('Are you sure you want to delete this contact?')) return;

    try {
        const response = await fetch(`${API_URL}/contacts/${id}`, {
            method: 'DELETE',
        });

        if (!response.ok) throw new Error('Failed to delete contact');

        loadContacts();
    } catch (error) {
        console.error('Error deleting contact:', error);
        alert('Failed to delete contact. Check console for details.');
    }
}

function filterContacts() {
    const searchTerm = searchInput.value.toLowerCase();
    const cards = document.querySelectorAll('.contact-card');

    cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(searchTerm) ? 'flex' : 'none';
    });

    const visibleCards = Array.from(cards).filter(card => card.style.display !== 'none');
    if (visibleCards.length === 0 && searchTerm) {
        contactsList.innerHTML = '<p class="empty-message">No contacts match your search.</p>';
    }
}

// Utility functions
function escapeHtml(text) {
    if (!text) return '';
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

function escapeQuotes(text) {
    if (!text) return '';
    return text.replace(/'/g, "\\'").replace(/"/g, '\\"');
}