const botao = document.querySelector<HTMLButtonElement>('[data-menu]');
const nav = document.getElementById('menu');
if (botao && nav) {
	const alternar = (abrir: boolean) => {
		botao.setAttribute('aria-expanded', String(abrir));
		nav.toggleAttribute('data-aberto', abrir);
		botao.textContent = abrir ? 'Fechar' : 'Menu';
	};
	botao.addEventListener('click', () => alternar(botao.getAttribute('aria-expanded') !== 'true'));
	document.addEventListener('keydown', (e) => {
		if (e.key === 'Escape' && botao.getAttribute('aria-expanded') === 'true') {
			alternar(false);
			botao.focus();
		}
	});
}
