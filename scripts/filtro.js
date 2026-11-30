// Melhoria 1: filtro simples e funcional das atividades por tipo.
const filtro = document.getElementById('filtroTipo');
const cards = document.querySelectorAll('.atividade-card');
const limpar = document.getElementById('limparFiltro');
const vazio = document.getElementById('semAtividades');

function filtrarAtividades() {
    let encontrados = 0;
    cards.forEach((card) => {
        const mostrar = filtro.value === 'Todos' || card.dataset.tipo === filtro.value;
        card.classList.toggle('d-none', !mostrar);
        if (mostrar) encontrados++;
    });
    vazio.classList.toggle('d-none', encontrados !== 0);
}

filtro.addEventListener('change', filtrarAtividades);
limpar.addEventListener('click', () => {
    filtro.value = 'Todos';
    filtrarAtividades();
});
