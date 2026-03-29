// ===== DARK/LIGHT MODE TOGGLE =====

const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;
const themeIcon = document.querySelector('.theme-toggle-icon');

// Verificar preferência salva ou preferência do sistema
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    
    setTheme(initialTheme);
}

// Definir tema
function setTheme(theme) {
    if (theme === 'light') {
        htmlElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        themeIcon.textContent = '🌙';
    } else {
        htmlElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'dark');
        themeIcon.textContent = '☀️';
    }
}

// Toggle entre temas
themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
});

// Inicializar tema ao carregar página
initTheme();

// Detectar mudança de preferência do sistema e aplicar
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    setTheme(e.matches ? 'dark' : 'light');
});

// ===== ARMAZENAR PERFIL ATIVO NO LOCALSTORAGE =====
function initProfileSelection() {
    const profileLinks = document.querySelectorAll('.profile-link');
    
    profileLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Encontrar o elemento figcaption (nome do perfil)
            const figcaption = link.querySelector('figcaption');
            // Encontrar o elemento img (imagem do perfil)
            const img = link.querySelector('img');
            
            if (figcaption && img) {
                const perfilNome = figcaption.textContent.trim();
                const perfilImagem = img.src;
                
                // Armazenar no localStorage
                localStorage.setItem('perfilAtivoNome', perfilNome);
                localStorage.setItem('perfilAtivoImagem', perfilImagem);
            }
        });
    });
}

// Inicializar seleção de perfil ao carregar página
document.addEventListener('DOMContentLoaded', initProfileSelection);
