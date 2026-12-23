// Transforma os campos preenchidos em uma mensagem de WhatsApp.
const iso = (d: Date) =>
	`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const depois = (valor: string, dias: number) => {
	const [a, m, d] = valor.split('-').map(Number);
	return iso(new Date(a, m - 1, d + dias));
};
const legivel = (i: HTMLInputElement | HTMLTextAreaElement) =>
	i.type === 'date' ? i.value.split('-').reverse().join('/') : i.value.trim();

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-whatsapp]')) {
	const chegada = form.querySelector<HTMLInputElement>('[data-chegada]');
	const saida = form.querySelector<HTMLInputElement>('[data-saida]');
	if (chegada && saida) {
		const hoje = iso(new Date());
		chegada.min = hoje;
		saida.min = depois(hoje, 1);
		chegada.addEventListener('change', () => {
			saida.min = depois(chegada.value || hoje, 1);
			if (saida.value && saida.value < saida.min) saida.value = saida.min;
		});
	}
	// O navegador valida os campos antes de disparar o "submit".
	form.addEventListener('submit', () => {
		const linhas = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-campo]')]
			.filter((i) => i.value.trim())
			.map((i) => `${i.dataset.campo}: ${legivel(i)}`);
		const intro = form.classList.contains('estadia')
			? 'Olá! Vim do site e gostaria de consultar uma estadia.'
			: 'Olá! Vim do site e gostaria de um orçamento.';
		form.querySelector<HTMLInputElement>('[data-texto]')!.value = [intro, ...linhas].join('\n');
	});
}
