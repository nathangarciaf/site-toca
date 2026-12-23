// Conteúdo do site: textos, contatos e perguntas.

export const site = {
	nome: 'Toca do Ceará',
	slogan: 'A onda é ser feliz',
	descricao:
		'Pousada em Regência, Linhares (ES), na reserva de Comboios. Suítes completas, café da manhã incluso, piscina, academia e internet rápida, perto de algumas das melhores ondas do Brasil.',
	telefone: '(27) 99859-1592',
	telefoneLink: 'tel:+5527998591592',
	whatsappNumero: '5527998591592',
	whatsappTexto: 'Olá! Vim do site e gostaria de mais informações',
	email: 'contato@tocadoceara.com.br',
	instagram: 'https://www.instagram.com/tocadoceara',
	booking: 'https://www.booking.com/hotel/br/toca-do-ceara-pousada-e-restobar.pt-br.html',
	// Nota exibida no Booking em 23/12/2026. Atualize aqui quando mudar.
	nota: '9,4',
	endereco: 'Av. Principal, s/n, Regência, Linhares – ES, 29914-000',
	mapaBusca: 'Pousada Toca do Ceará, Regência, Linhares - ES',
};

export const whatsapp = `https://api.whatsapp.com/send?phone=${site.whatsappNumero}&text=${encodeURIComponent(site.whatsappTexto)}`;

/** Raiz do site, sempre com barra no fim. No GitHub Pages inclui o nome do repositório. */
export const raiz = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Monta o endereço de uma página do site. */
export const rota = (pagina = '') => `${raiz}${pagina ? pagina + '/' : ''}`;

export const menu = [
	{ nome: 'Quem Somos', pagina: 'quem-somos' },
	{ nome: 'Acomodações', pagina: 'acomodacoes' },
	{ nome: 'Serviços', pagina: 'servicos' },
	{ nome: 'O que Fazer', pagina: 'o-que-fazer' },
	{ nome: 'Fotos', pagina: 'galeria-de-fotos' },
	{ nome: 'Reservas', pagina: 'reservas' },
];

export const quemSomos = [
	'Desde 2013, a Toca do Ceará tem se destacado no setor hoteleiro de Linhares, oferecendo uma experiência única de hospedagem em meio à natureza exuberante de Regência. Nossa pousada está situada na Avenida Principal, dentro da reserva de Comboios, uma das áreas de preservação mais importantes para tartarugas marinhas no mundo.',
	'Além do contato privilegiado com a vida selvagem, nossa localização também é um paraíso para os amantes do surfe, com ondas ranqueadas entre as melhores do Brasil. Recebemos hóspedes de diversas partes do país e do mundo, proporcionando uma estadia aconchegante, com um atendimento diferenciado e uma estrutura que une conforto e simplicidade.',
	`Com nota ${site.nota} no Booking, nossa pousada é referência em hospitalidade e qualidade. Nosso objetivo é oferecer uma experiência autêntica, conectando nossos visitantes com a cultura local e as belezas naturais da região.`,
	'Seja para relaxar, explorar a natureza ou aproveitar as ondas, a Toca do Ceará é o destino ideal para quem busca conforto, aventura e tranquilidade no litoral capixaba.',
];

export const servicos = [
	{ curto: 'Café da manhã', nome: 'Hospedagem com café da manhã incluso', texto: 'Desfrute de um café da manhã variado e completo, perfeito para começar o dia com energia antes de explorar as belezas naturais da região.' },
	{ curto: 'Piscina e quiosque', nome: 'Área de lazer com piscina e quiosque', texto: 'Nosso espaço de lazer conta com piscina ao ar livre, quiosque e ambiente relaxante, ideal para momentos de descanso e confraternização.' },
	{ curto: 'Boteco', nome: 'Serviço de boteco', texto: 'Petiscos e bebidas servidos em um ambiente descontraído, perfeito para aproveitar o fim do dia em Regência.' },
	{ curto: 'Academia', nome: 'Academia equipada', texto: 'Para quem deseja manter a rotina de exercícios, disponibilizamos uma academia com equipamentos modernos.' },
	{ curto: 'Estacionamento', nome: 'Estacionamento coberto', texto: 'Segurança e comodidade para o seu veículo, garantindo tranquilidade durante a estadia.' },
	{ curto: 'Suítes completas', nome: 'Suítes completas', texto: 'Nossos quartos são equipados com ar-condicionado, TV com streaming e frigobar, proporcionando conforto e praticidade.' },
	{ curto: 'Internet rápida', nome: 'Internet de alta velocidade com redundância de dados', texto: 'Conexão rápida e estável para quem precisa trabalhar remotamente ou assistir a conteúdos online sem interrupções.' },
	{ curto: 'Cafezinho da tarde', nome: 'Cafezinho da tarde cortesia', texto: 'Um diferencial especial para os hóspedes, proporcionando um momento agradável ao longo do dia.' },
	{ curto: 'Jogos', nome: 'Jogos e entretenimento', texto: 'Diversão garantida com opções de jogos disponíveis para toda a família.' },
	{ curto: 'E mais', nome: 'Outras amenidades', texto: 'Um ambiente acolhedor e atendimento diferenciado para tornar sua estadia em Regência ainda mais especial.' },
];

export const servicosIntro =
	'Uma hospedagem completa em Regência, com estrutura confortável e serviços diferenciados. Conforto, lazer e contato com a natureza para quem busca descanso ou aventura no litoral do Espírito Santo.';

export const perguntas = [
	{ p: 'A pousada tem Wi-Fi?', r: 'Sim, disponibilizamos internet com redundância de dados de alta velocidade, garantindo conexão estável para lazer ou trabalho remoto.' },
	{ p: 'Onde está localizada a Toca do Ceará?', r: 'A Toca do Ceará está situada em Regência, Linhares (ES), na Avenida Principal, dentro da reserva de Comboios, um dos maiores redutos de tartarugas marinhas do mundo.' },
	{ p: 'Há opções de lazer na pousada?', r: 'Sim, oferecemos piscina, quiosque, serviço de boteco, academia e jogos, além de internet de alta velocidade para garantir entretenimento e conforto durante sua estadia.' },
	{ p: 'A pousada possui estacionamento?', r: 'Sim, contamos com estacionamento coberto e seguro para proporcionar mais comodidade e tranquilidade aos nossos hóspedes.' },
	{ p: 'O café da manhã está incluso na diária?', r: 'Sim, todas as nossas diárias incluem um café da manhã completo e variado, garantindo uma refeição deliciosa para começar o dia.' },
	{ p: 'Como posso fazer uma reserva?', r: 'Você pode fazer sua reserva entrando em contato conosco pelo site, telefone ou WhatsApp. Recomendamos reservar com antecedência para garantir disponibilidade.' },
];

// Página "O que Fazer". Fontes, consultadas em 23/12/2026: portal Turismo Linhares, ICMBio,
// Cadastro Nacional de Museus (Ibram) e A Gazeta. `busca` é o que abre no Google Maps.
export const passeiosIntro =
	'Regência fica onde o Rio Doce encontra o mar. Estes são quatro lugares para conhecer durante a sua estadia.';

export const passeios = [
	{
		nome: 'Praia de Regência',
		texto: 'As ondas fortes fazem desta praia um dos destinos de surfe mais procurados do Espírito Santo. Também é um bom lugar para caminhar na areia e pescar. Confira as condições do mar antes de entrar na água.',
		local: 'Litoral de Regência, perto da Reserva de Comboios, Linhares – ES',
		busca: 'Praia de Regência, Linhares - ES',
	},
	{
		nome: 'Foz do Rio Doce',
		texto: 'É o encontro do rio com o mar. Nos passeios de barco com pescadores da vila, dá para ver os manguezais e as pequenas ilhas do rio, algumas com plantações de cacau.',
		local: 'Foz do Rio Doce, vila de Regência, Linhares – ES',
		busca: 'Foz do Rio Doce, Regência, Linhares - ES',
	},
	{
		nome: 'Reserva de Comboios e Projeto Tamar',
		texto: 'A reserva protege 833 hectares de restinga e praia onde as tartarugas marinhas desovam, entre elas a tartaruga-gigante. No Centro de Visitantes, você conhece o trabalho de conservação. Confirme o horário antes de ir.',
		local: 'Reserva Biológica de Comboios, a cerca de 7 km da vila de Regência, Linhares – ES',
		busca: 'Reserva Biológica de Comboios, Linhares - ES',
	},
	{
		nome: 'Museu Histórico e antigo farol',
		texto: 'O museu conta a história da vila, do congo e de Caboclo Bernardo, o pescador que salvou marinheiros de um naufrágio na foz do rio em 1887. Na frente dele fica a cúpula do antigo farol, símbolo de Regência. Confirme o horário antes de ir.',
		local: 'Rua Espírito Santo, s/n, vila de Regência, Linhares – ES',
		busca: 'Museu Histórico de Regência, Linhares - ES',
	},
];

export const mapaLink = (busca: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(busca)}`;
