import type { CaseStudy } from './types';

/**
 * Nara Mitsubishi: site da concessionária (dez 2026).
 * Fontes: repo do site (git log de 04 a 07/12/2026, README e a auditoria do site antigo de 07/12/2026) e o
 * Lighthouse no celular rodado em 08/12/2026 na produção: modelo 100, ofertas 99, seminovos 100, home 82 e 94;
 * SEO e boas práticas 100 nas quatro. Os números do site antigo (34, 55, 18,3 s, 16,3 MB) são da auditoria.
 * Prints e vídeos feitos do build de produção em 08/12/2026 (pipeline em Claude outputs/nara-case/).
 *
 * Sem `liveUrl` de propósito: o site novo está publicado num endereço da Vercel, com os formulários ligados ao
 * CRM da loja, e o domínio nara.com.br ainda serve o site antigo. Ligar o link só depois da troca do domínio.
 */
const B = '/cases/nara-mitsubishi';
// tamanhos reais dos arquivos (evitam que a página pule enquanto as imagens lazy carregam)
const WIDE = { width: 2000, height: 1250 };
const PHONE = { width: 900, height: 1948 };

const naraMitsubishi: CaseStudy = {
  pt: {
    slug: 'nara-mitsubishi',
    accent: '#F0222E',
    kicker: 'Case Study — 2026',
    title: 'Nara Mitsubishi',
    subtitle:
      'O site de uma concessionária Mitsubishi de Brasília refeito do zero: o carro em 3D na home, páginas de modelo, ofertas e seminovos, e cada formulário criando o lead direto no CRM da loja. Do primeiro commit às 84 páginas publicadas em quatro dias, por uma pessoa.',
    cover: {
      src: `${B}/cover.webp`,
      alt: 'Três telas do site novo da Nara Mitsubishi sobre fundo areia: a home com a Nova Triton, o showroom com o carro em 3D e a linha com os três modelos',
    },
    meta: [
      { label: 'Cliente', value: 'Nara Mitsubishi · concessionária, Brasília' },
      { label: 'Período', value: 'Dez 2026' },
      { label: 'Papel', value: 'Design engineer, solo' },
      { label: 'Frentes', value: 'Site · 3D · Leads e CRM · SEO/GEO' },
      { label: 'Status', value: 'Publicado, aguardando a troca do domínio' },
    ],
    stats: [
      { value: '4 dias', label: 'do primeiro commit às 84 páginas publicadas' },
      { value: '55 → 100', label: 'nota de velocidade da página de modelo no celular (Lighthouse)' },
      { value: '1,3 s', label: 'para o carro aparecer na página de modelo no celular (eram 18,3 s)' },
      { value: '36', label: 'endereços do site antigo redirecionados para os novos' },
    ],
    intro: [
      'A Nara vende Mitsubishi em Brasília desde 1992 e foi a primeira concessionária da marca na cidade. O site não acompanhava: os carros nem estavam no menu, a página de um modelo levava 18 segundos para mostrar o carro num celular com 4G e quase toda página terminava no mesmo formulário.',
      'Refiz o site do zero, com design e código saindo das mesmas mãos. Antes de desenhar, auditei o site antigo página por página. Depois vieram a home com o carro em 3D, as páginas internas e a ligação dos formulários com o CRM da loja. Trabalhei com agentes de IA sob a minha direção, e por isso o prazo se mede em dias.',
    ],
    roleLabel: 'O que eu fiz',
    roleList: [
      'Auditoria do site antigo',
      'Arquitetura de informação',
      'Design das páginas',
      'Site em Astro',
      '3D em three.js',
      'Leads no CRM',
      'SEO técnico e GEO',
      'Cookies e LGPD',
      'Orquestração de agentes de IA',
    ],
    sections: [
      {
        kicker: '01 — O ponto de partida',
        title: 'O site antigo escondia o carro',
        body: [
          'No site antigo, os modelos só apareciam em cards da home. O menu levava a consórcio, seguros e blog, mas a nenhum carro, e o comparador de versões ficava escondido. No celular, a home tirava 34 de 100 em velocidade no Lighthouse.',
          'Antes de desenhar, mapeei todas as telas e fiz duas auditorias, uma de conteúdo e uma técnica. Delas saíram a nova arquitetura, a lista do que corrigir e os 36 endereços antigos que precisavam continuar funcionando depois da troca.',
        ],
        image: {
          src: `${B}/gap-pt.webp`,
          alt: 'A home do site antigo da Nara em preto e branco ao lado da home nova em cores, com a Nova Triton em tela cheia',
          caption: 'A home antiga e a home nova. Mesma loja, mesmos carros.',
          width: 1600,
          height: 1000,
        },
      },
      {
        kicker: '02 — Decisão: a referência',
        title: 'Concessionária com acabamento de montadora',
        body: [
          'Site de concessionária costuma ser um catálogo com formulário. Só que o cliente já passou pelo site da fábrica e chega esperando o mesmo cuidado. As referências foram páginas de montadora, e a home conta a história na rolagem: a foto em tela cheia, a linha, o carro em 3D, a tecnologia, os depoimentos e as duas lojas.',
          'O 3D ficou onde ajuda a escolher. A câmera dá a volta no carro conforme a página rola, dá para girar com o dedo e trocar a cor da pintura. O modelo só é baixado quando a seção se aproxima, e o aparelho que não dá conta do 3D mostra uma foto no lugar.',
        ],
        showcase: {
          frame: 'flat',
          items: [
            {
              src: `${B}/showroom-3d-poster.webp`,
              video: { src: `${B}/showroom-3d.mp4` },
              alt: 'Vídeo: a câmera dá a volta num Outlander em 3D conforme a página rola, da frente à vista de cima, e a pintura troca de cor',
              label: 'Showroom em 3D',
              meta: 'vídeo · home',
              caption: 'A rolagem move a câmera em volta do carro. As bolinhas trocam a cor da pintura.',
            },
            {
              src: `${B}/home-hero.webp`,
              alt: 'Topo da home: a Nova Triton em tela cheia, com o menu em pílula e o botão de test drive',
              label: 'Home',
              meta: 'topo',
              size: 'half',
              ...WIDE,
            },
            {
              src: `${B}/home-linha.webp`,
              alt: 'A linha na home: Nova Triton, Eclipse Cross e Outlander PHEV lado a lado',
              label: 'A linha',
              meta: 'três modelos',
              size: 'half',
              ...WIDE,
            },
          ],
        },
      },
      {
        kicker: '03 — Decisão: onde investir',
        title: 'Um botão de partida no lugar da tabela de potência',
        body: [
          'Picape se escolhe pelo motor. No lugar de uma tabela de cavalos e torque, a seção da Nova Triton tem um botão de partida. Um clique liga o motor: o conta-giros sobe, os pistões se movem e dá para acelerar até 100 km/h. Potência e torque são os números oficiais da Mitsubishi. As curvas são ilustrativas, e o painel avisa.',
          'O som é sintetizado no navegador, sem arquivo de áudio para baixar, e o turbo demora a encher como num motor de verdade.',
        ],
        showcase: {
          frame: 'flat',
          items: [
            {
              src: `${B}/motor-poster.webp`,
              video: { src: `${B}/motor.mp4` },
              alt: 'Vídeo: o painel do motor abre, o motor dá a partida, o conta-giros sobe e os gráficos de torque, pistões e turbo se movem',
              label: 'Dê a partida',
              meta: 'vídeo · motor 2.4 biturbo diesel',
              caption: 'O painel do motor da Nova Triton: 205 cv e 47,9 kgfm, em movimento.',
            },
          ],
        },
      },
      {
        kicker: '04 — O lead',
        title: 'Test drive em quatro passos, e o lead direto no CRM',
        body: [
          'O formulário antigo era o mesmo em quase toda página, pedia CPF e não dizia o que acontecia depois. O agendamento novo abre num painel sobre a página, em quatro passos curtos que cabem na tela sem rolar. No celular ele sobe como uma folha.',
          'Cada envio cria o lead no CRM da HyperGestor, que eu também redesenhei. O CRM distribui para um consultor, confere duplicados e avisa a equipe. Se ele falhar, a tela oferece o WhatsApp com a mensagem pronta, e o contato não se perde. Vendas, peças e agendamento têm cada um o seu número.',
        ],
        showcase: {
          frame: 'flat',
          items: [
            {
              src: `${B}/test-drive-poster.webp`,
              video: { src: `${B}/test-drive.mp4` },
              alt: 'Vídeo: o painel de test drive abre sobre a página e passa pelos quatro passos até a confirmação do agendamento',
              label: 'Agendar test drive',
              meta: 'vídeo · quatro passos',
              caption: 'Do botão à confirmação, sem sair da página. Dados fictícios, nenhum lead enviado.',
            },
          ],
        },
      },
      {
        kicker: '05 — As páginas',
        title: 'Cada página interna responde a uma pergunta de quem compra',
        body: [
          'São 84 páginas. A de modelo põe versões, cores e preços lado a lado, com a ficha técnica completa. A de oferta mostra a economia em reais colada ao preço. Os seminovos ganharam filtros que funcionam, e o comparador de versões foi para o menu.',
          'O financiamento tem simulador de parcela, na home e na página própria. Peças e acessórios viraram um catálogo só.',
        ],
        showcase: {
          frame: 'flat',
          items: [
            {
              src: `${B}/modelo-triton.webp`,
              alt: 'Página da Nova Triton: a picape em tela cheia numa lavoura, com o preço de entrada e os botões de test drive e de versões',
              label: 'Página de modelo',
              meta: '/modelos/triton',
              size: 'half',
              ...WIDE,
            },
            {
              src: `${B}/modelo-versoes.webp`,
              alt: 'Versões da Nova Triton em abas: a GL MT com foto, preço, itens de série e as sete cores',
              label: 'Versões e cores',
              meta: '/modelos/triton',
              size: 'half',
              ...WIDE,
            },
            {
              src: `${B}/ofertas.webp`,
              alt: 'Página de ofertas com a maior economia em destaque e o preço de entrada de cada modelo',
              label: 'Ofertas',
              meta: '/ofertas',
              size: 'half',
              ...WIDE,
            },
            {
              src: `${B}/oferta-detalhe.webp`,
              alt: 'Oferta da Nova Triton HPE-S: o preço anterior riscado, o preço da oferta e a economia em reais logo abaixo',
              label: 'Detalhe da oferta',
              meta: '/ofertas/nova-triton-hpe-s',
              size: 'half',
              ...WIDE,
            },
            {
              src: `${B}/seminovos.webp`,
              alt: 'Estoque de seminovos com o filtro Mitsubishi ligado: 21 carros encontrados, busca, ordenação e filtros por marca, preço e ano',
              label: 'Seminovos',
              meta: '/seminovos',
              size: 'half',
              ...WIDE,
            },
            {
              src: `${B}/comparar.webp`,
              alt: 'Comparador com três versões da Nova Triton lado a lado: preço, destaque e motor de cada uma',
              label: 'Comparar versões',
              meta: '/comparar',
              size: 'half',
              ...WIDE,
            },
          ],
        },
        galleryTitle: 'No celular',
        gallery: [
          { src: `${B}/mobile-home.webp`, alt: 'Home da Nara no celular, com a Nova Triton e os botões de test drive e de modelos', ...PHONE },
          { src: `${B}/mobile-menu.webp`, alt: 'Menu aberto no celular: os três modelos no topo e, abaixo, comprar e seminovos', ...PHONE },
          { src: `${B}/mobile-showroom.webp`, alt: 'Showroom em 3D no celular, com o Outlander, as cores e a barra fixa de simular parcela e test drive', ...PHONE },
          { src: `${B}/mobile-test-drive.webp`, alt: 'Agendamento de test drive no celular, numa folha que sobe da base da tela', ...PHONE },
        ],
        galleryCaption: 'Home, menu, showroom em 3D e test drive no celular. Os modelos abrem o menu, e a barra fixa mantém o test drive a um toque.',
      },
      {
        kicker: '06 — Performance, SEO e LGPD',
        title: 'Rápido no celular, legível para o Google e para as IAs',
        body: [
          'Velocidade entrou como requisito. As fotos saem em AVIF, com WebP de reserva: num teste com seis fotos do próprio site, o AVIF manteve a fidelidade usando 31% menos bytes. No Lighthouse para celular, a página de modelo foi de 55 para 100, e a lista de seminovos caiu de 16,3 MB para 0,4 MB.',
          'Cada página diz ao Google o que é: a loja, o carro, a oferta e o caminho até ela, em dados estruturados. O site tem sitemap, um robots.txt que recebe os buscadores de IA e um llms.txt. O aviso de cookies deixa recusar com o mesmo destaque de aceitar, e nenhuma medição dispara antes da escolha.',
        ],
        image: {
          src: `${B}/seo-pt.webp`,
          alt: 'Três cartões com trechos do robots.txt, dos dados estruturados e do llms.txt do site, e as notas do Lighthouse no celular',
          caption: 'robots.txt, dados estruturados e llms.txt do site em produção, com o Lighthouse no celular de 8 de dezembro de 2026.',
          width: 1600,
          height: 1000,
        },
      },
      {
        kicker: '07 — Onde está',
        title: 'Pronto para a troca do domínio',
        body: [
          'O site novo está publicado: 84 páginas, formulários ligados ao CRM e os endereços antigos apontando para os novos. O domínio nara.com.br ainda serve o site antigo, e a troca é o passo que falta.',
          'Do primeiro commit ao último ajuste da auditoria foram quatro dias, de 4 a 7 de dezembro de 2026.',
        ],
      },
    ],
    outcomesLabel: 'Resultado',
    outcomesTitle: 'O que mudou para a loja',
    outcomes: [
      '84 páginas publicadas em quatro dias, por uma pessoa',
      'Página de modelo no celular: Lighthouse de 55 para 100, com o carro na tela em 1,3 s',
      'SEO e boas práticas em 100 no Lighthouse nas quatro páginas medidas',
      'Formulários criando o lead no CRM, com o WhatsApp de reserva se algo falhar',
      'Modelos no menu, comparador à vista e um WhatsApp por setor',
      '36 endereços antigos redirecionados, prontos para a troca do domínio',
    ],
    stackLabel: 'Ferramentas',
    stack: [
      'Astro 7',
      'TypeScript',
      'Tailwind CSS 4',
      'GSAP',
      'three.js',
      'Vercel',
      'Consent Mode v2',
      'schema.org · llms.txt',
      'Agentes de IA',
    ],
    cta: {
      heading: 'Quer conversar sobre este projeto?',
      sub: 'Posso mostrar as decisões e o que está por trás de cada tela.',
      label: 'Falar comigo',
    },
    ui: { back: 'Voltar aos projetos', visit: 'Visitar o site' },
    seo: {
      title: 'Nara Mitsubishi: site de concessionária com showroom 3D | Wellington Mota',
      description:
        'Site da Nara Mitsubishi, concessionária de Brasília, refeito em Astro: showroom 3D, 84 páginas, leads direto no CRM e Lighthouse 100 na página de modelo. Feito em quatro dias.',
    },
  },

  en: {
    slug: 'nara-mitsubishi',
    accent: '#F0222E',
    kicker: 'Case Study — 2026',
    title: 'Nara Mitsubishi',
    subtitle:
      'The website of a Mitsubishi dealership in Brasília, rebuilt from scratch: the car in 3D on the home page, model, offer and used-car pages, and every form creating the lead straight in the dealership’s CRM. From first commit to 84 published pages in four days, by one person.',
    cover: {
      src: `${B}/cover.webp`,
      alt: 'Three screens of the new Nara Mitsubishi website on a sand background: the home page with the Nova Triton, the showroom with the car in 3D and the lineup with the three models',
    },
    meta: [
      { label: 'Client', value: 'Nara Mitsubishi · dealership, Brasília' },
      { label: 'Period', value: 'Dec 2026' },
      { label: 'Role', value: 'Design engineer, solo' },
      { label: 'Fronts', value: 'Website · 3D · Leads and CRM · SEO/GEO' },
      { label: 'Status', value: 'Published, waiting for the domain switch' },
    ],
    stats: [
      { value: '4 days', label: 'from first commit to 84 published pages' },
      { value: '55 → 100', label: 'speed score of the model page on mobile (Lighthouse)' },
      { value: '1.3 s', label: 'for the car to show up on the model page on mobile (it was 18.3 s)' },
      { value: '36', label: 'old-site addresses redirected to the new ones' },
    ],
    intro: [
      'Nara has sold Mitsubishi in Brasília since 1992 and was the brand’s first dealership in the city. The website did not keep up: the cars were not even in the menu, a model page took 18 seconds to show the car on a phone on 4G, and almost every page ended in the same form.',
      'I rebuilt the site from scratch, with design and code coming from the same hands. Before designing, I audited the old site page by page. Then came the home page with the car in 3D, the inner pages and the wiring of the forms to the dealership’s CRM. I worked with AI agents under my direction, which is why the timeline is measured in days.',
    ],
    roleLabel: 'What I did',
    roleList: [
      'Audit of the old site',
      'Information architecture',
      'Page design',
      'Astro website',
      '3D in three.js',
      'Leads into the CRM',
      'Technical SEO and GEO',
      'Cookies and privacy',
      'AI agent orchestration',
    ],
    sections: [
      {
        kicker: '01 — The starting point',
        title: 'The old site hid the car',
        body: [
          'On the old site, the models only showed up as cards on the home page. The menu led to purchase plans, insurance and a blog, but to no car, and the version comparison tool was buried. On mobile, the home page scored 34 out of 100 for speed on Lighthouse.',
          'Before designing, I mapped every screen and ran two audits, one on content and one technical. They produced the new architecture, the list of what to fix and the 36 old addresses that had to keep working after the switch.',
        ],
        image: {
          src: `${B}/gap-en.webp`,
          alt: 'The home page of Nara’s old website in black and white next to the new home page in color, with the Nova Triton full screen',
          caption: 'The old home page and the new one. Same dealership, same cars.',
          width: 1600,
          height: 1000,
        },
      },
      {
        kicker: '02 — Decision: the reference',
        title: 'A dealership with an automaker’s finish',
        body: [
          'A dealership website is usually a catalog with a form. But the customer has already been to the manufacturer’s site and arrives expecting the same care. The references were automaker pages, and the home tells the story as you scroll: the full-screen photo, the lineup, the car in 3D, the technology, the testimonials and the two stores.',
          'The 3D went where it helps people choose. The camera circles the car as the page scrolls, you can turn it with a finger and change the paint color. The model only downloads when the section gets close, and a device that cannot handle 3D shows a photo instead.',
        ],
        showcase: {
          frame: 'flat',
          items: [
            {
              src: `${B}/showroom-3d-poster.webp`,
              video: { src: `${B}/showroom-3d.mp4` },
              alt: 'Video: the camera circles a 3D Outlander as the page scrolls, from the front to a top view, and the paint changes color',
              label: '3D showroom',
              meta: 'video · home',
              caption: 'Scrolling moves the camera around the car. The dots change the paint color.',
            },
            {
              src: `${B}/home-hero.webp`,
              alt: 'Top of the home page: the Nova Triton full screen, with the pill menu and the test-drive button',
              label: 'Home',
              meta: 'top',
              size: 'half',
              ...WIDE,
            },
            {
              src: `${B}/home-linha.webp`,
              alt: 'The lineup on the home page: Nova Triton, Eclipse Cross and Outlander PHEV side by side',
              label: 'The lineup',
              meta: 'three models',
              size: 'half',
              ...WIDE,
            },
          ],
        },
      },
      {
        kicker: '03 — Decision: where to invest',
        title: 'A start button instead of a power table',
        body: [
          'People choose a pickup by its engine. Instead of a table of horsepower and torque, the Nova Triton section has a start button. One click starts the engine: the rev counter climbs, the pistons move and you can accelerate to 100 km/h. Power and torque are Mitsubishi’s official figures. The curves are illustrative, and the panel says so.',
          'The sound is synthesized in the browser, with no audio file to download, and the turbo takes a moment to spool, like a real engine.',
        ],
        showcase: {
          frame: 'flat',
          items: [
            {
              src: `${B}/motor-poster.webp`,
              video: { src: `${B}/motor.mp4` },
              alt: 'Video: the engine panel opens, the engine starts, the rev counter climbs and the torque, piston and turbo charts move',
              label: 'Start the engine',
              meta: 'video · 2.4 twin-turbo diesel',
              caption: 'The Nova Triton engine panel: 205 cv and 47.9 kgfm, in motion.',
            },
          ],
        },
      },
      {
        kicker: '04 — The lead',
        title: 'A test drive in four steps, and the lead straight into the CRM',
        body: [
          'The old form was the same on almost every page, asked for a tax ID number and did not say what happened next. The new booking opens in a panel over the page, in four short steps that fit the screen without scrolling. On a phone it rises as a sheet.',
          'Each submission creates the lead in the HyperGestor CRM, which I also redesigned. The CRM assigns it to a salesperson, checks for duplicates and notifies the team. If it fails, the screen offers WhatsApp with the message ready, and the contact is not lost. Sales, parts and service each have their own number.',
        ],
        showcase: {
          frame: 'flat',
          items: [
            {
              src: `${B}/test-drive-poster.webp`,
              video: { src: `${B}/test-drive.mp4` },
              alt: 'Video: the test-drive panel opens over the page and goes through the four steps to the booking confirmation',
              label: 'Book a test drive',
              meta: 'video · four steps',
              caption: 'From the button to the confirmation, without leaving the page. Fictional data, no lead sent.',
            },
          ],
        },
      },
      {
        kicker: '05 — The pages',
        title: 'Every inner page answers a buyer’s question',
        body: [
          'There are 84 pages. The model page puts versions, colors and prices side by side, with the full spec sheet. The offer page shows the saving in reais right next to the price. Used cars got filters that work, and the version comparison moved into the menu.',
          'Financing has an instalment simulator, on the home page and on its own page. Parts and accessories became one catalog.',
        ],
        showcase: {
          frame: 'flat',
          items: [
            {
              src: `${B}/modelo-triton.webp`,
              alt: 'Nova Triton page: the pickup full screen in a crop field, with the starting price and the test-drive and versions buttons',
              label: 'Model page',
              meta: '/modelos/triton',
              size: 'half',
              ...WIDE,
            },
            {
              src: `${B}/modelo-versoes.webp`,
              alt: 'Nova Triton versions in tabs: the GL MT with its photo, price, standard features and seven colors',
              label: 'Versions and colors',
              meta: '/modelos/triton',
              size: 'half',
              ...WIDE,
            },
            {
              src: `${B}/ofertas.webp`,
              alt: 'Offers page with the biggest saving featured and the starting price of each model',
              label: 'Offers',
              meta: '/ofertas',
              size: 'half',
              ...WIDE,
            },
            {
              src: `${B}/oferta-detalhe.webp`,
              alt: 'Nova Triton HPE-S offer: the previous price struck through, the offer price and the saving in reais right below',
              label: 'Offer detail',
              meta: '/ofertas/nova-triton-hpe-s',
              size: 'half',
              ...WIDE,
            },
            {
              src: `${B}/seminovos.webp`,
              alt: 'Used-car stock with the Mitsubishi filter on: 21 cars found, search, sorting and filters by brand, price and year',
              label: 'Used cars',
              meta: '/seminovos',
              size: 'half',
              ...WIDE,
            },
            {
              src: `${B}/comparar.webp`,
              alt: 'Comparison tool with three Nova Triton versions side by side: price, highlight and engine of each',
              label: 'Compare versions',
              meta: '/comparar',
              size: 'half',
              ...WIDE,
            },
          ],
        },
        galleryTitle: 'On a phone',
        gallery: [
          { src: `${B}/mobile-home.webp`, alt: 'Nara home page on a phone, with the Nova Triton and the test-drive and models buttons', ...PHONE },
          { src: `${B}/mobile-menu.webp`, alt: 'Menu open on a phone: the three models at the top, then buying options and used cars', ...PHONE },
          { src: `${B}/mobile-showroom.webp`, alt: '3D showroom on a phone, with the Outlander, the paint colors and the fixed bar for the instalment simulator and the test drive', ...PHONE },
          { src: `${B}/mobile-test-drive.webp`, alt: 'Test-drive booking on a phone, in a sheet that rises from the bottom of the screen', ...PHONE },
        ],
        galleryCaption: 'Home, menu, 3D showroom and test drive on a phone. The models open the menu, and the fixed bar keeps the test drive one tap away.',
      },
      {
        kicker: '06 — Performance, SEO and privacy',
        title: 'Fast on a phone, readable for Google and for AIs',
        body: [
          'Speed was a requirement from the start. Photos ship as AVIF, with WebP as a fallback: in a test with six of the site’s own photos, AVIF kept the same fidelity with 31% fewer bytes. On Lighthouse for mobile, the model page went from 55 to 100, and the used-car list dropped from 16.3 MB to 0.4 MB.',
          'Every page tells Google what it is: the dealership, the car, the offer and the path to it, in structured data. The site has a sitemap, a robots.txt that welcomes AI search crawlers and an llms.txt. The cookie notice lets you refuse as easily as accept, and no tracking fires before the choice.',
        ],
        image: {
          src: `${B}/seo-en.webp`,
          alt: 'Three cards with excerpts of the site’s robots.txt, structured data and llms.txt, plus the Lighthouse mobile scores',
          caption: 'robots.txt, structured data and llms.txt from the production site, with the Lighthouse mobile run of December 8, 2026.',
          width: 1600,
          height: 1000,
        },
      },
      {
        kicker: '07 — Where it stands',
        title: 'Ready for the domain switch',
        body: [
          'The new site is published: 84 pages, forms wired to the CRM and the old addresses pointing to the new ones. The nara.com.br domain still serves the old site, and the switch is the step that is left.',
          'From the first commit to the last audit fix it took four days, December 4 to 7, 2026.',
        ],
      },
    ],
    outcomesLabel: 'Outcome',
    outcomesTitle: 'What changed for the dealership',
    outcomes: [
      '84 pages published in four days, by one person',
      'Model page on mobile: Lighthouse from 55 to 100, with the car on screen in 1.3 s',
      'SEO and best practices at 100 on Lighthouse on the four pages measured',
      'Forms creating the lead in the CRM, with WhatsApp as a fallback if anything fails',
      'Models in the menu, the comparison tool in plain sight and one WhatsApp number per department',
      '36 old addresses redirected, ready for the domain switch',
    ],
    stackLabel: 'Tools',
    stack: [
      'Astro 7',
      'TypeScript',
      'Tailwind CSS 4',
      'GSAP',
      'three.js',
      'Vercel',
      'Consent Mode v2',
      'schema.org · llms.txt',
      'AI agents',
    ],
    cta: {
      heading: 'Want to talk about this project?',
      sub: 'I can walk you through the decisions and what is behind each screen.',
      label: 'Get in touch',
    },
    ui: { back: 'Back to projects', visit: 'Visit the site' },
    seo: {
      title: 'Nara Mitsubishi: dealership website with a 3D showroom | Wellington Mota',
      description:
        'Website for Nara Mitsubishi, a dealership in Brasília, rebuilt in Astro: 3D showroom, 84 pages, leads straight into the CRM and Lighthouse 100 on the model page. Built in four days.',
    },
  },
};

export default naraMitsubishi;
