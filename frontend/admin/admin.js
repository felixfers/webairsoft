const API_BASE_URL = 'http://localhost:8000';
let token = localStorage.getItem('token');

// Verificar autenticación
function checkAuth() {
    if (token) {
        document.getElementById('login-section').classList.add('hidden');
        document.getElementById('dashboard').classList.remove('hidden');
        loadStats();
    }
}

// Login
document.getElementById('login-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    try {
        const formData = new FormData();
        formData.append('username', username);
        formData.append('password', password);
        
        const response = await fetch(`${API_BASE_URL}/auth/token`, {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const data = await response.json();
            token = data.access_token;
            localStorage.setItem('token', token);
            checkAuth();
        } else {
            alert('Error en login');
        }
    } catch (error) {
        console.error('Login error:', error);
    }
});

// Logout
document.getElementById('logout-btn')?.addEventListener('click', () => {
    localStorage.removeItem('token');
    token = null;
    location.reload();
});

// Cargar estadísticas
async function loadStats() {
    try {
        const headers = {
            'Authorization': `Bearer ${token}`
        };
        
        // Obtener miembros activos
        const membersRes = await fetch(`${API_BASE_URL}/members/?status=active`, { headers });
        const members = await membersRes.json();
        document.getElementById('active-members').textContent = members.length;
        
        // Obtener eventos
        const eventsRes = await fetch(`${API_BASE_URL}/events/`, { headers });
        const events = await eventsRes.json();
        const upcoming = events.filter(e => new Date(e.date) >= new Date());
        document.getElementById('upcoming-events').textContent = upcoming.length;
        
    } catch (error) {
        console.error('Error cargando stats:', error);
    }
}

// Mostrar formularios
function showForm(type) {
    const container = document.getElementById('forms-container');
    
    if (type === 'member') {
        container.innerHTML = `
            <div class="form-container">
                <h3>Nuevo Miembro</h3>
                <form id="new-member-form">
                    <input type="text" name="name" placeholder="Nombre completo" required>
                    <input type="text" name="role" placeholder="Rol en el equipo" required>
                    <input type="date" name="join_date" required>
                    <input type="text" name="photo_url" placeholder="URL de foto (opcional)">
                    <textarea name="bio" placeholder="Biografía"></textarea>
                    <select name="status">
                        <option value="active">Activo</option>
                        <option value="retired">Retirado</option>
                    </select>
                    <button type="submit">Guardar Miembro</button>
                </form>
            </div>
        `;
        
        document.getElementById('new-member-form').addEventListener('submit', createMember);
    }
}

// Crear nuevo miembro
async function createMember(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    try {
        const response = await fetch(`${API_BASE_URL}/members/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data)
        });
        
        if (response.ok) {
            alert('Miembro creado exitosamente');
            loadStats();
            document.getElementById('forms-container').innerHTML = '';
        }
    } catch (error) {
        console.error('Error creando miembro:', error);
    }
}

// Inicializar
checkAuth();