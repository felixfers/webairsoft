// Qué debes aprender: Fetch API, Promesas, async/await, DOM manipulation
const API_BASE_URL = 'http://localhost:8000';

// Cargar miembros
async function loadMembers(status = 'all') {
    try {
        let url = `${API_BASE_URL}/members/`;
        if (status !== 'all') {
            url += `?status=${status}`;
        }
        
        const response = await fetch(url);
        const members = await response.json();
        
        displayMembers(members);
    } catch (error) {
        console.error('Error cargando miembros:', error);
        document.getElementById('members-container').innerHTML = 
            '<p class="error">Error al cargar los miembros</p>';
    }
}

// Mostrar miembros en el grid
function displayMembers(members) {
    const container = document.getElementById('members-container');
    
    if (members.length === 0) {
        container.innerHTML = '<p>No hay miembros para mostrar</p>';
        return;
    }
    
    container.innerHTML = members.map(member => `
        <div class="member-card">
            <img src="${member.photo_url || 'https://via.placeholder.com/300x200'}" 
                 alt="${member.name}" 
                 class="member-img">
            <div class="member-info">
                <h3>${member.name}</h3>
                <span class="member-role">${member.role}</span>
                <p>${member.bio || 'Miembro del club'}</p>
                <span class="member-status ${member.status === 'active' ? 'status-active' : 'status-retired'}">
                    ${member.status === 'active' ? 'Activo' : 'Retirado'}
                </span>
            </div>
        </div>
    `).join('');
}

// Cargar eventos
async function loadEvents() {
    try {
        const response = await fetch(`${API_BASE_URL}/events/`);
        const events = await response.json();
        
        displayEvents(events);
    } catch (error) {
        console.error('Error cargando eventos:', error);
    }
}

// Mostrar eventos
function displayEvents(events) {
    const container = document.getElementById('events-container');
    
    if (events.length === 0) {
        container.innerHTML = '<p>No hay eventos próximos</p>';
        return;
    }
    
    // Ordenar por fecha más cercana
    events.sort((a, b) => new Date(a.date) - new Date(b.date));
    
    container.innerHTML = events.map(event => `
        <div class="event-card">
            <h3>${event.title}</h3>
            <p><i class="far fa-calendar"></i> ${new Date(event.date).toLocaleDateString()}</p>
            <p><i class="fas fa-map-marker-alt"></i> ${event.location}</p>
            <p>${event.description || ''}</p>
        </div>
    `).join('');
}

// Filtros de miembros
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remover clase active de todos
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Agregar al botón clickeado
            button.classList.add('active');
            
            // Cargar miembros con filtro
            const status = button.dataset.status;
            loadMembers(status);
        });
    });
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    loadMembers();
    loadEvents();
    setupFilters();
    
    // Smooth scrolling para navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});