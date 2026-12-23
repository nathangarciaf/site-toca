// Animações que dependem da rolagem ou do ponteiro.
// Com "reduzir movimento" ligado no aparelho, nada aqui roda.
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const todos = <T extends Element = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];

const aoVer = (alvo: Element, faz: () => void, threshold = 0) => {
	const obs = new IntersectionObserver(
		(entradas) => {
			if (!entradas.some((e) => e.isIntersecting)) return;
			obs.disconnect();
			faz();
		},
		{ threshold, rootMargin: '0px 0px -10% 0px' },
	);
	obs.observe(alvo);
};

function entradas() {
	const tipos: [string, string][] = [
		['sobe', '.sobre > *, .servicos-topo > *, .duvidas > h2, .perguntas details, .fotos a h2, .chegar h2, .linha div > *, .quadros h2, .quadros p, .texto > *, .convite > *, .fim h2'],
		['abre-baixo', '.regencia figure:nth-child(odd)'],
		['abre-cima', '.regencia figure:nth-child(even), .ondas img'],
		['abre-lado', '.fotos > img, .linha > img, .fim > img, .rodape > .varanda'],
		['pousa', '.mural li'],
	];
	// A margem de cima enorme garante que nada fique escondido se a pessoa pular para o fim da página.
	const obs = new IntersectionObserver(
		(lista) => {
			for (const e of lista) {
				if (!e.isIntersecting) continue;
				const el = e.target as HTMLElement;
				obs.unobserve(el);
				el.classList.remove('espera');
				// Devolve ao elemento as transições originais dele.
				setTimeout(() => el.removeAttribute('data-entrada'), 1700);
			}
		},
		{ rootMargin: '100000px 0px -8% 0px' },
	);
	// O navegador não baixa foto recortada até ela aparecer; aqui ela é pedida um pouco antes.
	const perto = new IntersectionObserver(
		(lista) => {
			for (const e of lista) {
				if (!e.isIntersecting) continue;
				perto.unobserve(e.target);
				e.target.querySelectorAll('img').forEach((f) => (f.loading = 'eager'));
			}
		},
		{ rootMargin: '1200px 0px' },
	);
	for (const [tipo, seletor] of tipos) {
		for (const el of todos(seletor)) {
			// Só esconde o que ainda está fora da tela: nada pisca ao carregar.
			if (el.getBoundingClientRect().top < innerHeight) continue;
			const i = [...el.parentElement!.children].indexOf(el);
			el.style.setProperty('--atraso', `${(tipo === 'pousa' ? i % 3 : Math.min(i, 5)) * 90}ms`);
			if (tipo === 'pousa') el.style.setProperty('--giro', `${[-4, 3, -2, 5][i % 4]}deg`);
			el.dataset.entrada = tipo;
			el.classList.add('espera');
			obs.observe(el);
			if (tipo.startsWith('abre')) perto.observe(el.parentElement!);
		}
	}
}

function ondaNasLetras() {
	const passar = (titulo: HTMLElement) => {
		if (titulo.classList.contains('passa-onda')) return;
		titulo.classList.add('passa-onda');
		setTimeout(() => titulo.classList.remove('passa-onda'), 900 + titulo.querySelectorAll('.letra').length * 40);
	};
	for (const titulo of todos('h2:has(.letra)')) aoVer(titulo, () => passar(titulo), 0.4);

	const capa = document.querySelector<HTMLElement>('.slogan h1');
	if (!capa) return;
	setTimeout(() => passar(capa), 2200);
	capa.addEventListener('click', () => passar(capa));
	if (!matchMedia('(hover: hover)').matches) return;
	// No computador, a crista segue o ponteiro.
	const letras = [...capa.querySelectorAll<HTMLElement>('.letra')];
	let centros: { x: number; y: number }[] = [];
	capa.addEventListener('pointerenter', () => {
		centros = letras.map((l) => {
			const r = l.getBoundingClientRect();
			return { x: r.left + r.width / 2 + scrollX, y: r.top + r.height / 2 + scrollY };
		});
	});
	capa.addEventListener('pointermove', (e) => {
		letras.forEach((l, i) => {
			const c = centros[i];
			if (!c) return;
			const d = Math.hypot(e.pageX - c.x, (e.pageY - c.y) * 1.3) / 130;
			l.style.translate = `0 ${(-0.2 * Math.exp(-d * d)).toFixed(3)}em`;
		});
	});
	capa.addEventListener('pointerleave', () => letras.forEach((l) => (l.style.translate = '')));
}

function nota() {
	const el = document.querySelector<HTMLElement>('.nota strong');
	const final = el?.textContent ?? '';
	const valor = Number(final.replace(',', '.'));
	if (!el || !valor) return;
	aoVer(el, () => {
		el.style.minWidth = `${el.offsetWidth}px`;
		const inicio = performance.now();
		const passo = (agora: number) => {
			const p = Math.min(Math.max((agora - inicio) / 1300, 0), 1);
			el.textContent = p === 1 ? final : (valor * (1 - (1 - p) ** 3)).toFixed(1).replace('.', ',');
			if (p < 1) requestAnimationFrame(passo);
		};
		requestAnimationFrame(passo);
	});
}

function portas() {
	for (const andar of todos('.andar')) {
		aoVer(andar, () => {
			andar.querySelectorAll<HTMLElement>('[data-porta][aria-pressed="false"]').forEach((porta, i) => {
				porta.style.setProperty('--i', String(i));
				porta.classList.add('espia');
				porta.addEventListener('animationend', () => porta.classList.remove('espia'), { once: true });
				porta.addEventListener('click', () => porta.classList.remove('espia'), { once: true });
			});
		}, 0.35);
	}
}

function mare() {
	const svg = document.querySelector<SVGSVGElement>('[data-mare]');
	if (!svg) return;
	const [molhada, agua, espuma] = svg.querySelectorAll('path');
	let forca = 0;
	let quadro = 0;
	let antes = 0;
	let t = 0;
	let alcance = 38;
	let ultimaRolagem = scrollY;
	let visivel = false;
	const linha = (recuo: number) => {
		const pontos: string[] = [];
		for (let x = 1200; x >= 0; x -= 20) {
			const y = recuo + (5 + forca * 9) * Math.sin(x / 118 + t * 1.5) + (3 + forca * 5) * Math.sin(x / 53 - t * 2.1);
			pontos.push(`${x} ${Math.min(Math.max(y, 2), 87).toFixed(1)}`);
		}
		return pontos.join('L');
	};
	const desenhar = (agora: number) => {
		const dt = Math.min((agora - antes) / 1000, 0.05);
		antes = agora;
		// O tempo anda conforme a força: a água acalma sozinha uns segundos depois da rolagem.
		t += dt * Math.min(forca * 2.5, 1);
		forca = Math.max(forca - dt * 0.24, 0);
		const praia = 30 + 16 * Math.sin(t * 0.9) + forca * 14;
		// A areia molhada demora a secar quando a água recua.
		alcance = Math.max(praia, alcance - dt * 9 * Math.min(forca * 2.5, 1));
		const borda = linha(praia);
		agua.setAttribute('d', `M0 0H1200L${borda}Z`);
		espuma.setAttribute('d', `M${borda}`);
		molhada.setAttribute('d', `M0 0H1200L${linha(alcance + 7)}Z`);
		quadro = visivel && forca > 0 ? requestAnimationFrame(desenhar) : 0;
	};
	const agitar = (quanto: number) => {
		forca = Math.min(forca + quanto, 1);
		if (visivel && !quadro) {
			antes = performance.now();
			quadro = requestAnimationFrame(desenhar);
		}
	};
	new IntersectionObserver(([e]) => {
		visivel = e.isIntersecting;
		if (visivel) agitar(0.6);
	}).observe(svg);
	addEventListener('scroll', () => {
		const d = Math.abs(scrollY - ultimaRolagem);
		ultimaRolagem = scrollY;
		if (visivel) agitar(Math.min(d / 500, 0.25));
	}, { passive: true });
	svg.parentElement!.addEventListener('pointermove', (e) => {
		if (e.clientY - svg.getBoundingClientRect().top < 120) agitar(0.03);
	});
}

function farol() {
	const cena = document.querySelector<HTMLElement>('.farol');
	if (!cena) return;
	const acender = () => cena.classList.add('acesa');
	// Só anoitece depois que a foto carregou.
	aoVer(cena, () => cena.querySelector('img')!.decode().then(acender, () => {}), 0.6);
	cena.addEventListener('pointerenter', acender);
	cena.querySelector('.noite')!.addEventListener('animationend', () => cena.classList.remove('acesa'));
}

if (!quieto) {
	entradas();
	ondaNasLetras();
	nota();
	portas();
	mare();
	farol();
}
