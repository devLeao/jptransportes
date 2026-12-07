'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent, MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from 'react';
import Image from 'next/image';

const whatsappNumber = '5531973522505';
const whatsappDisplay = '(31) 97352-2505';

declare global {
  interface Window {
    gtag_report_conversion?: (url?: string) => false;
  }
}

const services = [
  {
    id: '01',
    title: 'Locação de Vans e Ônibus',
    subtitle: 'Frota disponível para empresas, eventos e viagens.',
    description:
      'Locação de veículos para deslocamentos pontuais, fretamento, excursões e operações completas de transporte com conforto e segurança.',
    photos: [
      '/servicos/locacao-1.jpg',
      '/servicos/locacao-2.jpg',
      '/servicos/locacao-3.jpg',
      '/servicos/frotajp.mp4',
    ],
    items: [
      'Vans para grupos menores',
      'Ônibus para viagens e excursões',
      'Atendimento para empresas e eventos',
      'Conforto, segurança e pontualidade',
    ],
  },
  {
    id: '02',
    title: 'Excursões e Passeios',
    subtitle: 'Experiências organizadas com mais conforto.',
    description:
      'Transporte para turismo, passeios e viagens em grupo com organização, comodidade e apoio para diferentes roteiros.',
    photos: [
      '/servicos/excursoes-1.jpg',
      '/servicos/excursoes-2.jpg',
      '/servicos/excursoes-3.jpg',
    ],
    items: [
      'Passeios turísticos',
      'Viagens bate-volta',
      'Grupos fechados e excursões',
      'Roteiros personalizados',
    ],
  },
  {
    id: '03',
    title: 'Transfer para Aeroportos',
    subtitle: 'Agilidade do embarque ao destino.',
    description:
      'Serviço de transfer com carro e van para aeroportos, com foco em pontualidade, praticidade e uma experiência mais tranquila.',
    photos: [
      '/servicos/aeroporto-1.mp4',
      '/servicos/aeroporto-2.jpg',
      '/servicos/aeroporto-3.jpg',
    ],
    items: [
      'Transfer individual e em grupo',
      'Carros e vans',
      'Atendimento executivo',
      'Embarque e desembarque com segurança',
    ],
  },
  {
    id: '04',
    title: 'Eventos e Viagens em Grupo',
    subtitle: 'Logística pensada para grandes deslocamentos.',
    description:
      'Soluções para shows, casamentos, eventos corporativos, grupos religiosos, confraternizações e viagens especiais.',
    photos: [
      '/servicos/eventos-1.jpg',
      '/servicos/eventos-2.jpg',
      '/servicos/eventos-3.jpg',
    ],
    items: [
      'Eventos corporativos e sociais',
      'Shows e viagens em grupo',
      'Transporte para grupos fechados',
      'Planejamento logístico personalizado',
    ],
  },
  {
    id: '05',
    title: 'Transporte Escolar e Empresarial',
    subtitle: 'Rotina com responsabilidade e organização.',
    description:
      'Operações recorrentes com foco em confiança, segurança e compromisso com horários para empresas e instituições.',
    photos: [
      '/servicos/escolar-1.mp4',
      '/servicos/escolar-3.jpg',
    ],
    items: [
      'Fretamento escolar',
      'Fretamento empresarial',
      'Rotas organizadas',
      'Compromisso com horários',
    ],
  },
  {
    id: '06',
    title: 'Transporte Executivo',
    subtitle: 'Atendimento mais sofisticado para clientes exigentes.',
    description:
      'Uma proposta voltada para executivos, empresas e clientes que valorizam discrição, conforto e alto padrão no atendimento.',
    photos: [
      '/servicos/executivo-1.mp4',
      '/servicos/executivo-2.mp4',
      '/servicos/executivo-3.mp4',
    ],
    items: [
      'Atendimento premium',
      'Conforto e discrição',
      'Ideal para reuniões, aeroportos e eventos',
      'Experiência refinada de transporte',
    ],
  },
];

type FleetPhoto = {
  label: string;
  src: string;
  type?: 'image' | 'video';
  position?: string;
};

type FleetGroup = 'onibus' | 'double-deck' | 'van' | 'executivo';

type FleetVehicle = {
  name: string;
  category: string;
  group: FleetGroup;
  capacity: string;
  description: string;
  features?: string[];
  idealFor?: string[];
  badge?: string;
  photos: FleetPhoto[];
};

const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

const trackWhatsAppClick = (event: ReactMouseEvent<HTMLAnchorElement>, url: string) => {
  if (typeof window.gtag_report_conversion === 'function') {
    event.preventDefault();
    window.gtag_report_conversion(url);
  }
};

const doubleDeckFeatures = [
  'Ar-condicionado',
  'Televisão',
  'Som para guia',
  '2 geladeiras',
  'Luz noturna interna',
  'Banheiro',
];

const fleet: FleetVehicle[] = [
  {
    name: 'Marcopolo Paradiso DD',
    category: 'Double deck',
    group: 'double-deck',
    capacity: '53 lugares · 44 semi-leito + 9 leito',
    description:
      'Double decker Paradiso 1800 Double Class Luxo, com poltronas semi-leito no piso superior e leito no inferior. Ideal para viagens longas, excursões e turismo com muito conforto.',
    features: doubleDeckFeatures,
    badge: 'Novo na frota',
    photos: [
      { label: 'Lateral', src: '/frota/marcopolo-dd-lateral.jpg', position: 'center 62%' },
      { label: 'Traseira lateral', src: '/frota/marcopolo-dd-traseira-lateral.jpg', position: 'center 62%' },
      { label: 'Frente', src: '/frota/marcopolo-dd-frente.jpg', position: 'center 45%' },
      { label: 'Traseira', src: '/frota/marcopolo-dd-traseira.jpg', position: 'center 45%' },
      { label: 'Poltrona leito', src: '/frota/marcopolo-dd-interna.jpg', position: 'center 40%' },
    ],
  },
  {
    name: 'Ônibus Volvo',
    category: 'Rodoviário',
    group: 'onibus',
    capacity: '53 lugares',
    description:
      'Veículo amplo para rotas corporativas, turismo e viagens com atendimento estruturado para grupos.',
    idealFor: ['Rotas corporativas', 'Turismo', 'Viagens em grupo'],
    photos: [
      { label: 'Externa', src: '/frota/onibusvolvo.jpeg' },
      { label: 'Interna', src: '/frota/onibusvolvointerna.jpeg' },
    ],
  },
  {
    name: 'Busscar Panorâmico DD',
    category: 'Double deck',
    group: 'double-deck',
    capacity: '53 lugares · semi-leito luxo',
    description:
      'Double decker panorâmico Semi Leito Luxo, com 44 poltronas semi-leito no piso superior e 9 leito no inferior. Viagens longas com conforto, segurança e estrutura completa.',
    features: doubleDeckFeatures,
    badge: 'Novo na frota',
    photos: [
      { label: 'Lateral', src: '/frota/busscar-dd-lateral.jpg', position: 'center 70%' },
      { label: 'Lateral 2', src: '/frota/busscar-dd-lateral-2.jpg', position: 'center 70%' },
      { label: 'Traseira lateral', src: '/frota/busscar-dd-traseira-lateral.jpg', position: 'center 52%' },
      { label: 'Frente', src: '/frota/busscar-dd-frente.jpg', position: 'center 45%' },
      { label: 'Traseira', src: '/frota/busscar-dd-traseira.jpg', position: 'center 45%' },
      { label: 'Salão superior', src: '/frota/busscar-dd-interna.jpg', position: 'center 45%' },
      { label: 'Poltronas', src: '/frota/busscar-dd-interna-2.jpg', position: 'center 45%' },
    ],
  },
  {
    name: 'Ônibus Comil DD',
    category: 'Double deck',
    group: 'double-deck',
    capacity: '60 lugares',
    description:
      'Modelo double deck indicado para viagens de longa distância, turismo e operações premium em grupo.',
    idealFor: ['Longa distância', 'Turismo', 'Grupos grandes'],
    photos: [
      { label: 'Externa', src: '/frota/dd.jpeg' },
      { label: 'Interna', src: '/frota/internodd.jpeg' },
    ],
  },
  {
    name: 'Ônibus Busscar LD',
    category: 'Low driver',
    group: 'onibus',
    capacity: '44 lugares',
    description:
      'Opção rodoviária confortável para excursões, fretamento e deslocamentos planejados com alta capacidade.',
    idealFor: ['Excursões', 'Fretamento', 'Viagens planejadas'],
    photos: [
      { label: 'Externa', src: '/frota/ld.jpeg' },
      { label: 'Interna', src: '/frota/internold.jpeg' },
    ],
  },
  {
    name: 'Van 313 Mercedes',
    category: 'Van executiva',
    group: 'van',
    capacity: '15 lugares',
    description:
      'Van versátil para transfers, eventos, empresas e grupos menores que precisam de agilidade.',
    idealFor: ['Transfers', 'Eventos', 'Empresas'],
    photos: [
      { label: 'Externa', src: '/frota/van313.jpeg' },
    ],
  },
  {
    name: 'Van 415 Mercedes',
    category: 'Van executiva',
    group: 'van',
    capacity: '15 lugares',
    description:
      'Ideal para grupos médios, transporte empresarial, passeios e deslocamentos com mais flexibilidade.',
    idealFor: ['Transporte empresarial', 'Passeios', 'Grupos médios'],
    photos: [
      { label: 'Externa', src: '/frota/van415.jpeg' },
      { label: 'Interna', src: '/frota/van415interna.jpeg' },
    ],
  },
  {
    name: 'Van 515 Mercedes',
    category: 'Van executiva',
    group: 'van',
    capacity: '17 lugares',
    description:
      'Van de maior capacidade para operações em grupo, fretamento e viagens curtas com conforto.',
    idealFor: ['Fretamento', 'Viagens curtas', 'Grupos'],
    photos: [
      { label: 'Externa', src: '/frota/van515.jpeg' },
      { label: 'Interna', src: '/frota/van515interna.jpeg' },
    ],
  },
  {
    name: 'Carro privado',
    category: 'Executivo',
    group: 'executivo',
    capacity: '7 lugares',
    description:
      'Atendimento privativo para executivos, aeroportos e deslocamentos discretos com mais conforto.',
    idealFor: ['Executivos', 'Aeroportos', 'Atendimento privativo'],
    photos: [
      { label: 'Externa', src: '/frota/carroprivado.mp4', type: 'video' },
      { label: 'Interna', src: '/frota/privadointerno.jpeg' },
    ],
  },
];

const fleetFilters: { id: 'todos' | FleetGroup; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'double-deck', label: 'Double deck' },
  { id: 'onibus', label: 'Ônibus' },
  { id: 'van', label: 'Vans' },
  { id: 'executivo', label: 'Executivo' },
];

const isVideoSrc = (photo: FleetPhoto) => photo.type === 'video' || photo.src.endsWith('.mp4');

function CheckIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function FleetCard({ vehicle }: { vehicle: FleetVehicle }) {
  const [activePhoto, setActivePhoto] = useState(0);
  const totalPhotos = vehicle.photos.length;
  const currentPhoto = vehicle.photos[activePhoto] ?? vehicle.photos[0];
  const isVideo = isVideoSrc(currentPhoto);
  const quoteUrl = buildWhatsAppUrl(
    `Olá! Vi o veículo ${vehicle.name} no site da JP Transportes e gostaria de solicitar um orçamento.`
  );

  const changePhoto = (direction: 1 | -1) => {
    setActivePhoto((prev) => (prev + direction + totalPhotos) % totalPhotos);
  };

  return (
    <article className="group/card flex h-full flex-col overflow-hidden rounded-[24px] border border-zinc-200 bg-white shadow-xl shadow-zinc-950/10 transition-all duration-500 hover:border-red-700/50 hover:shadow-2xl hover:shadow-red-950/10 dark:border-white/10 dark:bg-[#0c0c0e] dark:shadow-black/40">
      <div className="relative h-[320px] sm:h-[380px] lg:h-[440px] overflow-hidden bg-zinc-900">
        {isVideo ? (
          <video
            key={currentPhoto.src}
            src={currentPhoto.src}
            className="media-fade h-full w-full object-cover transition-transform duration-700 group-hover/card:scale-[1.03]"
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <Image
            key={currentPhoto.src}
            src={currentPhoto.src}
            alt={`${vehicle.name} - ${currentPhoto.label.toLowerCase()}`}
            fill
            sizes="(min-width: 1280px) 600px, (min-width: 1024px) 540px, (min-width: 640px) 460px, 86vw"
            draggable={false}
            style={{ objectPosition: currentPhoto.position ?? 'center' }}
            className="media-fade object-cover transition-transform duration-700 group-hover/card:scale-[1.03]"
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10" />

        <div className="absolute left-4 right-4 top-4 flex items-start justify-between gap-3">
          <span className="rounded-full bg-red-700 px-3 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-white shadow-lg shadow-black/25">
            {vehicle.category}
          </span>

          {vehicle.badge && (
            <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-red-700 shadow-lg shadow-black/25 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red-600" />
              </span>
              {vehicle.badge}
            </span>
          )}
        </div>

        {totalPhotos > 1 && (
          <>
            <button
              type="button"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => changePhoto(-1)}
              className="absolute left-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-zinc-950 md:opacity-0 md:group-hover/card:opacity-100"
              aria-label={`Foto anterior do ${vehicle.name}`}
            >
              ←
            </button>
            <button
              type="button"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => changePhoto(1)}
              className="absolute right-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-zinc-950 md:opacity-0 md:group-hover/card:opacity-100"
              aria-label={`Próxima foto do ${vehicle.name}`}
            >
              →
            </button>
          </>
        )}

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-6">
          <div className="min-w-0">
            <p className="text-[10px] font-black uppercase tracking-[0.28em] text-white/60">
              {currentPhoto.label}
            </p>
            <h4 className="mt-2 text-2xl md:text-3xl font-black uppercase leading-[0.95] tracking-tighter text-white drop-shadow-xl">
              {vehicle.name}
            </h4>
            <p className="mt-2 text-[11px] font-black uppercase tracking-[0.2em] text-red-400">
              {vehicle.capacity}
            </p>
          </div>

          {totalPhotos > 1 && (
            <span className="shrink-0 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-[10px] font-black tracking-[0.2em] text-white/85 backdrop-blur">
              {String(activePhoto + 1).padStart(2, '0')} / {String(totalPhotos).padStart(2, '0')}
            </span>
          )}
        </div>
      </div>

      {totalPhotos > 1 && (
        <div className="relative z-20 flex gap-2 overflow-x-auto px-5 pt-4 md:px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {vehicle.photos.map((photo, index) => (
            <button
              type="button"
              key={photo.src}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => setActivePhoto(index)}
              className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-zinc-900 transition-all duration-300 ${
                activePhoto === index
                  ? 'ring-2 ring-red-700 ring-offset-2 ring-offset-white dark:ring-offset-[#0c0c0e]'
                  : 'opacity-55 hover:opacity-100'
              }`}
              aria-label={`Ver foto: ${photo.label}`}
            >
              {isVideoSrc(photo) ? (
                <span className="grid h-full w-full place-items-center text-white">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <polygon points="6 4 20 12 6 20 6 4" />
                  </svg>
                </span>
              ) : (
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  sizes="64px"
                  draggable={false}
                  style={{ objectPosition: photo.position ?? 'center' }}
                  className="object-cover"
                />
              )}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {vehicle.description}
        </p>

        {vehicle.features && (
          <ul className="mt-5 grid grid-cols-2 gap-2">
            {vehicle.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-[12px] font-semibold text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200"
              >
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-red-700/10 text-red-700 dark:bg-red-500/15 dark:text-red-400">
                  <CheckIcon />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        )}

        {!vehicle.features && vehicle.idealFor && (
          <div className="mt-5">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-zinc-400 dark:text-white/45">
              Ideal para
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {vehicle.idealFor.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-2 text-[12px] font-semibold text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto pt-6">
          <a
            href={quoteUrl}
            onClick={(event) => trackWhatsAppClick(event, quoteUrl)}
            className="group/cta flex w-full items-center justify-between gap-4 rounded-xl bg-zinc-950 px-5 py-4 text-[11px] font-black uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-red-700 active:scale-[0.98] dark:bg-white dark:text-zinc-950 dark:hover:bg-red-700 dark:hover:text-white"
          >
            Orçamento deste veículo
            <span className="transition-transform duration-300 group-hover/cta:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </article>
  );
}

function FleetCarousel({ vehicles }: { vehicles: FleetVehicle[] }) {
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const scrollFrame = useRef(0);
  const animationFrame = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const dragState = useRef({
    isDragging: false,
    startX: 0,
    scrollLeft: 0,
  });

  const getClosestCardIndex = () => {
    const carousel = carouselRef.current;

    if (!carousel) return activeIndex;

    const carouselCenter = carousel.getBoundingClientRect().left + carousel.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    Array.from(carousel.children).forEach((child, index) => {
      const rect = child.getBoundingClientRect();
      const childCenter = rect.left + rect.width / 2;
      const distance = Math.abs(carouselCenter - childCenter);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    return closestIndex;
  };

  const updateActiveCard = () => {
    setActiveIndex(getClosestCardIndex());
  };

  useEffect(() => {
    return () => {
      if (scrollFrame.current) {
        cancelAnimationFrame(scrollFrame.current);
      }

      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, []);

  const handleCarouselScroll = () => {
    if (scrollFrame.current) {
      cancelAnimationFrame(scrollFrame.current);
    }

    scrollFrame.current = requestAnimationFrame(updateActiveCard);
  };

  const animateCarouselTo = (target: number) => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    if (animationFrame.current) {
      cancelAnimationFrame(animationFrame.current);
    }

    const start = carousel.scrollLeft;
    const maxScroll = carousel.scrollWidth - carousel.clientWidth;
    const end = Math.max(0, Math.min(target, maxScroll));
    const distance = end - start;
    const duration = 720;
    const startTime = performance.now();
    const easeOutQuart = (progress: number) => 1 - Math.pow(1 - progress, 4);

    const step = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);

      carousel.scrollLeft = start + distance * easeOutQuart(progress);

      if (progress < 1) {
        animationFrame.current = requestAnimationFrame(step);
      }
    };

    animationFrame.current = requestAnimationFrame(step);
  };

  const getCardOffset = (index: number) => {
    const carousel = carouselRef.current;
    const card = carousel?.children[index] as HTMLElement | undefined;

    if (!carousel || !card) return 0;

    return card.offsetLeft - (carousel.clientWidth - card.clientWidth) / 2;
  };

  const goToCard = (index: number) => {
    animateCarouselTo(getCardOffset(index));
    setActiveIndex(index);
  };

  const scrollFleet = (direction: 'prev' | 'next') => {
    const nextIndex =
      direction === 'next'
        ? Math.min(activeIndex + 1, vehicles.length - 1)
        : Math.max(activeIndex - 1, 0);

    goToCard(nextIndex);
  };

  const startDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;

    if ((event.target as HTMLElement).closest('button, a, input, textarea, select')) {
      return;
    }

    const carousel = carouselRef.current;

    if (!carousel) return;

    dragState.current = {
      isDragging: true,
      startX: event.clientX,
      scrollLeft: carousel.scrollLeft,
    };

    if (animationFrame.current) {
      cancelAnimationFrame(animationFrame.current);
    }

    carousel.setPointerCapture(event.pointerId);
    carousel.classList.add('cursor-grabbing');
  };

  const moveDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const carousel = carouselRef.current;

    if (!carousel || !dragState.current.isDragging) return;

    event.preventDefault();
    const walk = (event.clientX - dragState.current.startX) * 1.15;
    carousel.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const carousel = carouselRef.current;

    if (!carousel || !dragState.current.isDragging) return;

    dragState.current.isDragging = false;

    if (carousel.hasPointerCapture(event.pointerId)) {
      carousel.releasePointerCapture(event.pointerId);
    }

    carousel.classList.remove('cursor-grabbing');

    const closestIndex = getClosestCardIndex();
    goToCard(closestIndex);
  };

  const hasMultiple = vehicles.length > 1;

  return (
    <div className="relative">
      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={() => scrollFleet('prev')}
            disabled={activeIndex === 0}
            className="absolute left-2 top-[38%] z-20 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full border border-zinc-200 bg-white/95 text-zinc-950 shadow-xl shadow-zinc-950/15 backdrop-blur transition-all duration-300 hover:-translate-x-0.5 hover:border-red-700 hover:bg-red-700 hover:text-white disabled:pointer-events-none disabled:opacity-0 dark:border-white/15 dark:bg-white/90 md:grid xl:-left-7"
            aria-label="Ver veículo anterior"
          >
            ←
          </button>

          <button
            type="button"
            onClick={() => scrollFleet('next')}
            disabled={activeIndex === vehicles.length - 1}
            className="absolute right-2 top-[38%] z-20 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full border border-zinc-200 bg-white/95 text-zinc-950 shadow-xl shadow-zinc-950/15 backdrop-blur transition-all duration-300 hover:translate-x-0.5 hover:border-red-700 hover:bg-red-700 hover:text-white disabled:pointer-events-none disabled:opacity-0 dark:border-white/15 dark:bg-white/90 md:grid xl:-right-7"
            aria-label="Ver próximo veículo"
          >
            →
          </button>
        </>
      )}

      <div
        ref={carouselRef}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={(event) => {
          if (dragState.current.isDragging) {
            endDrag(event);
          }
        }}
        onScroll={handleCarouselScroll}
        className="fleet-carousel flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto pb-6 select-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {vehicles.map((vehicle, index) => (
          <div
            key={vehicle.name}
            className={`min-w-[86vw] snap-center sm:min-w-[460px] lg:min-w-[540px] xl:min-w-[600px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              activeIndex === index
                ? 'scale-100 opacity-100'
                : 'scale-[0.965] opacity-60'
            }`}
          >
            <FleetCard vehicle={vehicle} />
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-col items-center gap-4 md:flex-row md:justify-between">
        <div className="flex items-center gap-4">
          <span className="text-sm font-black tracking-[0.2em] text-zinc-950 dark:text-white">
            {String(activeIndex + 1).padStart(2, '0')}
            <span className="text-zinc-400 dark:text-white/40"> / {String(vehicles.length).padStart(2, '0')}</span>
          </span>

          {hasMultiple && (
            <div className="flex items-center gap-1.5">
              {vehicles.map((vehicle, index) => (
                <button
                  type="button"
                  key={`${vehicle.name}-dot`}
                  onClick={() => goToCard(index)}
                  className="grid h-6 place-items-center"
                  aria-label={`Ir para ${vehicle.name}`}
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-500 ${
                      activeIndex === index
                        ? 'w-8 bg-red-700'
                        : 'w-3 bg-zinc-300 hover:bg-zinc-400 dark:bg-white/25 dark:hover:bg-white/50'
                    }`}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-zinc-500 dark:text-white/55">
          Arraste ou use as setas para ver a frota
        </p>
      </div>
    </div>
  );
}

function FleetShowcase() {
  const [filter, setFilter] = useState<'todos' | FleetGroup>('todos');
  const vehicles = filter === 'todos' ? fleet : fleet.filter((vehicle) => vehicle.group === filter);

  const countFor = (id: 'todos' | FleetGroup) =>
    id === 'todos' ? fleet.length : fleet.filter((vehicle) => vehicle.group === id).length;

  return (
    <>
      <div className="mb-8 md:mb-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {fleetFilters.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setFilter(item.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[11px] font-black uppercase tracking-[0.16em] transition-all duration-300 ${
                filter === item.id
                  ? 'border-red-700 bg-red-700 text-white shadow-lg shadow-red-900/25'
                  : 'border-zinc-300 bg-white text-zinc-700 hover:border-red-700 hover:text-red-700 dark:border-white/15 dark:bg-white/5 dark:text-white/80 dark:hover:border-white dark:hover:text-white'
              }`}
            >
              {item.label}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                  filter === item.id
                    ? 'bg-white/20 text-white'
                    : 'bg-zinc-100 text-zinc-500 dark:bg-white/10 dark:text-white/60'
                }`}
              >
                {countFor(item.id)}
              </span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3 lg:min-w-[420px]">
          {[
            { value: String(fleet.length), label: 'Veículos' },
            { value: '60', label: 'Lugares máx.' },
            { value: String(countFor('double-deck')), label: 'Double decks' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-zinc-200 bg-white/80 px-4 py-3 text-center backdrop-blur dark:border-white/10 dark:bg-white/[0.04]"
            >
              <p className="text-2xl md:text-3xl font-black tracking-tighter text-zinc-950 dark:text-white">
                {stat.value}
              </p>
              <p className="mt-1 text-[9px] md:text-[10px] font-black uppercase tracking-[0.18em] text-zinc-500 dark:text-white/55">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <FleetCarousel key={filter} vehicles={vehicles} />
    </>
  );
}

export default function Home() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [activeService, setActiveService] = useState(0);
  const [activePhoto, setActivePhoto] = useState(0);

  const currentService = useMemo(() => services[activeService], [activeService]);
  const currentServicePhoto = currentService.photos[activePhoto] ?? currentService.photos[0];
  const currentServicePhotoIsVideo =
    currentServicePhoto.endsWith('.mp4') ||
    currentServicePhoto.endsWith('.webm') ||
    currentServicePhoto.endsWith('.ogg');

  useEffect(() => {
    if (!pageRef.current) return;

    const sections = pageRef.current.querySelectorAll<HTMLElement>('.section-reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add('is-visible');

          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const totalPhotos = currentService.photos.length;

    const timeout = setTimeout(() => {
      setActivePhoto((prev) => (prev + 1) % totalPhotos);
    }, 4500);

    return () => clearTimeout(timeout);
  }, [activePhoto, currentService.photos]);

  const selectService = (index: number) => {
    setActiveService(index);
    setActivePhoto(0);
  };

  const serviceQuoteUrl = buildWhatsAppUrl(
    `Olá! Gostaria de um orçamento de ${currentService.title} com a JP Transportes e Viagens.`
  );

  const nextService = () => {
    setActiveService((prev) => (prev + 1) % services.length);
    setActivePhoto(0);
  };

  const prevService = () => {
    setActiveService((prev) => (prev - 1 + services.length) % services.length);
    setActivePhoto(0);
  };

  const handleQuoteSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const service = String(formData.get('service') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    const whatsappMessage = [
      'Olá, gostaria de solicitar um orçamento com a JP Transportes e Viagens.',
      name && `Nome: ${name}`,
      email && `E-mail: ${email}`,
      service && `Serviço desejado: ${service}`,
      message && `Mensagem: ${message}`,
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    if (typeof window.gtag_report_conversion === 'function') {
      window.gtag_report_conversion(whatsappUrl);
      return;
    }

    window.location.href = whatsappUrl;
  };

  return (
    <div
      ref={pageRef}
      className="relative bg-white dark:bg-zinc-950 transition-colors duration-500"
    >
      <section
        id="inicio"
        className="relative min-h-[calc(92svh-5rem)] md:min-h-[calc(100vh-5rem)] overflow-hidden flex items-start md:items-center"
      >
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/video.mp4"
          autoPlay
          muted
          loop
          playsInline
        />

        <div className="absolute inset-0 bg-black/55 dark:bg-black/65 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-red-950/75 via-black/45 to-black/30 dark:from-black/90 dark:via-black/70 dark:to-black/50 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none z-0">
          <h2 className="text-[34vw] md:text-[20vw] font-black text-white/[0.04] leading-none uppercase tracking-tighter italic">
            JP
          </h2>
        </div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10 w-full">
          <div className="max-w-4xl mx-auto text-center pt-16 pb-10 sm:pt-20 md:py-10 md:-translate-y-2 lg:-translate-y-4">
            <div className="hero-animate flex items-center justify-center gap-3 mb-4 md:mb-5">
              <div className="w-9 md:w-12 h-[3px] bg-red-700" />
              <span className="text-red-300 dark:text-red-400 text-[10px] md:text-[11px] font-black uppercase tracking-[0.32em]">
                BH & Região
              </span>
              <div className="w-9 md:w-12 h-[3px] bg-red-700" />
            </div>

            <Image
              src="/logobranca.png"
              alt="JP Transportes e Viagens"
              width={155}
              height={63}
              priority
              className="hero-animate mx-auto w-[98px] sm:w-[112px] md:w-[155px] object-contain drop-shadow-[0_12px_30px_rgba(0,0,0,0.35)] mb-4 md:mb-6"
            />

            <h1 className="hero-animate text-[clamp(2.55rem,11.4vw,4rem)] leading-[0.88] sm:text-5xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tighter">
              Transporte,
              <br />
              conforto e
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-200 dark:from-red-500 dark:to-red-300">
                confiança.
              </span>
            </h1>

            <p className="hero-animate text-white/85 text-[15px] sm:text-base md:text-lg max-w-[34rem] md:max-w-2xl mx-auto leading-relaxed font-semibold md:font-medium mt-4 md:mt-6">
              Soluções em viagens, fretamento, transfers, eventos e transporte executivo
              com a experiência que a JP entrega em cada trajeto.
            </p>

            <div className="hero-animate flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-3 md:gap-5 pt-6 md:pt-7">
              <a
                href="#contato"
                className="w-[min(88%,320px)] sm:w-auto inline-flex items-center justify-center bg-red-700 hover:bg-red-800 text-white font-bold px-7 py-3.5 md:px-10 md:py-5 rounded-xl md:rounded-sm transition-all shadow-2xl shadow-red-900/40 uppercase text-[10px] md:text-[11px] tracking-widest active:scale-95"
              >
                Solicitar orçamento
              </a>

              <a
                href="#frota"
                className="group inline-flex items-center justify-center gap-4 text-white font-bold text-[11px] uppercase tracking-widest"
              >
                <span className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                  →
                </span>
                Ver frota
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="solucoes"
        className="section-reveal relative py-20 md:py-32 bg-zinc-50 dark:bg-zinc-950 overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-24 md:h-32 bg-gradient-to-b from-transparent to-zinc-50/50 dark:to-zinc-900/10 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-zinc-200 to-transparent dark:via-white/10" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="reveal-item flex flex-col md:flex-row justify-between md:items-end mb-12 md:mb-16 gap-8">
            <div className="max-w-2xl text-left relative">
              <h2 className="text-sm font-black text-red-700 uppercase tracking-[0.3em] mb-4">
                O que fazemos
              </h2>
              <p className="text-3xl sm:text-5xl md:text-6xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter leading-[0.95]">
                Soluções completas em <br />
                <span className="text-zinc-600 dark:text-zinc-400">logística executiva</span>
              </p>
            </div>

            <p className="text-zinc-500 dark:text-zinc-400 max-w-md text-sm md:text-base font-medium border-l-2 border-red-700 pl-5 leading-relaxed">
              Transporte inteligente projetado para quem valoriza segurança, organização e
              uma boa experiência.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-6">
            <div className="reveal-item scroll-lift group relative overflow-hidden rounded-[22px] border border-zinc-200 bg-zinc-50/80 p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-red-700 hover:bg-white hover:shadow-2xl hover:shadow-zinc-950/10 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:bg-zinc-900/80">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-700 via-red-500 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="mb-8 inline-grid h-14 w-14 place-items-center rounded-2xl border border-zinc-200 bg-white text-red-700 shadow-sm transition-colors duration-500 group-hover:border-red-700 group-hover:bg-red-700 group-hover:text-white dark:border-zinc-800 dark:bg-zinc-950">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="9" y1="22" x2="9" y2="2"></line><line x1="15" y1="22" x2="15" y2="2"></line></svg>
              </div>
              <h3 className="text-xl font-black text-zinc-900 dark:text-white uppercase mb-4 tracking-tight">
                Corporativo
              </h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed font-medium">
                Logística para empresas com foco em pontualidade, organização e alto padrão de atendimento.
              </p>
            </div>

            <div className="reveal-item scroll-lift group relative overflow-hidden rounded-[22px] border border-zinc-200 bg-zinc-50/80 p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-red-700 hover:bg-white hover:shadow-2xl hover:shadow-zinc-950/10 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:bg-zinc-900/80">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-700 via-red-500 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="mb-8 inline-grid h-14 w-14 place-items-center rounded-2xl border border-zinc-200 bg-white text-red-700 shadow-sm transition-colors duration-500 group-hover:border-red-700 group-hover:bg-red-700 group-hover:text-white dark:border-zinc-800 dark:bg-zinc-950">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              </div>
              <h3 className="text-xl font-black text-zinc-900 dark:text-white uppercase mb-4 tracking-tight">
                Artistas & Eventos
              </h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed font-medium">
                Transporte confortável e bem planejado para eventos, produções, shows e deslocamentos especiais.
              </p>
            </div>

            <div className="reveal-item scroll-lift group relative overflow-hidden rounded-[22px] border border-zinc-200 bg-zinc-50/80 p-6 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-red-700 hover:bg-white hover:shadow-2xl hover:shadow-zinc-950/10 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:bg-zinc-900/80">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-700 via-red-500 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="mb-8 inline-grid h-14 w-14 place-items-center rounded-2xl border border-zinc-200 bg-white text-red-700 shadow-sm transition-colors duration-500 group-hover:border-red-700 group-hover:bg-red-700 group-hover:text-white dark:border-zinc-800 dark:bg-zinc-950">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4z"></path></svg>
              </div>
              <h3 className="text-xl font-black text-zinc-900 dark:text-white uppercase mb-4 tracking-tight">
                Turismo VIP
              </h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed font-medium">
                Viagens de lazer e negócios com estrutura, conforto e um padrão mais premium de atendimento.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="servicos"
        className="section-reveal relative py-20 md:py-28 bg-zinc-50 dark:bg-zinc-950 overflow-hidden"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-zinc-300 to-transparent dark:via-white/10" />
        <div className="absolute -top-32 right-0 h-72 w-72 rounded-full bg-red-700/10 blur-[120px]" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="reveal-item flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 md:mb-14">
            <div className="max-w-2xl">
              <h2 className="text-sm font-black text-red-700 uppercase tracking-[0.3em] mb-4">
                Serviços
              </h2>
              <h3 className="text-3xl sm:text-5xl md:text-6xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter leading-[0.95]">
                Operação completa para cada tipo de viagem
              </h3>
            </div>

            <p className="max-w-md text-zinc-500 dark:text-zinc-400 text-sm md:text-base leading-relaxed font-medium border-l-2 border-red-700 pl-5">
              Do planejamento ao deslocamento, cada serviço combina frota adequada, organização de rota e atendimento claro para o passageiro.
            </p>
          </div>

          <div className="reveal-item -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0 md:mb-8 md:grid md:grid-cols-3 md:gap-3 xl:grid-cols-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {services.map((service, index) => {
              const isActive = activeService === index;

              return (
                <button
                  type="button"
                  key={service.id}
                  onClick={() => selectService(index)}
                  aria-pressed={isActive}
                  className={`relative flex min-w-[200px] shrink-0 flex-col items-start gap-2 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 md:min-w-0 ${
                    isActive
                      ? 'border-red-700 bg-red-700 text-white shadow-xl shadow-red-900/25'
                      : 'border-zinc-200 bg-white text-zinc-900 hover:-translate-y-0.5 hover:border-red-700/60 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-white dark:hover:border-red-700/60'
                  }`}
                >
                  <span
                    className={`text-[10px] font-black tracking-[0.3em] ${
                      isActive ? 'text-white/70' : 'text-red-700'
                    }`}
                  >
                    {service.id}
                  </span>
                  <span className="text-[13px] font-black uppercase leading-tight tracking-tight">
                    {service.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-[1.25fr_0.75fr] gap-6 md:gap-8 items-start">
            <div className="reveal-item">
              <div className="relative h-[340px] sm:h-[420px] md:h-[480px] xl:h-[600px] rounded-[24px] overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-black shadow-2xl shadow-zinc-950/10">
                {currentServicePhotoIsVideo ? (
                  <video
                    key={currentServicePhoto}
                    src={currentServicePhoto}
                    className="media-fade h-full w-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <Image
                    key={currentServicePhoto}
                    src={currentServicePhoto}
                    alt={currentService.title}
                    fill
                    sizes="(min-width: 1280px) 760px, (min-width: 768px) 90vw, 100vw"
                    className="media-fade object-cover"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/5 to-black/55 pointer-events-none" />

                <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-4 p-4 sm:p-6">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-black/35 px-3 py-1.5 text-white/85 text-[10px] sm:text-xs font-black tracking-[0.3em] uppercase backdrop-blur">
                      <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                      {currentService.id} / {String(services.length).padStart(2, '0')}
                    </span>
                    <h4 className="mt-3 max-w-3xl text-[1.45rem] leading-[0.95] sm:text-3xl md:text-5xl font-black text-white uppercase tracking-tighter drop-shadow-2xl">
                      {currentService.title}
                    </h4>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={prevService}
                      className="w-11 h-11 md:w-12 md:h-12 rounded-full border border-white/35 bg-black/25 text-white backdrop-blur-md hover:bg-white hover:text-black transition-all active:scale-95 touch-manipulation"
                      aria-label="Serviço anterior"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={nextService}
                      className="w-11 h-11 md:w-12 md:h-12 rounded-full border border-white/35 bg-black/25 text-white backdrop-blur-md hover:bg-white hover:text-black transition-all active:scale-95 touch-manipulation"
                      aria-label="Próximo serviço"
                    >
                      →
                    </button>
                  </div>
                </div>

                <div className="absolute bottom-5 left-4 right-4 sm:left-6 sm:right-6 z-20 flex items-end justify-between gap-4">
                  <p className="hidden sm:block max-w-md text-sm font-semibold text-white/90 drop-shadow-lg">
                    {currentService.subtitle}
                  </p>

                  <div className="flex items-center gap-1">
                    {currentService.photos.map((_, index) => (
                      <button
                        type="button"
                        key={`${currentService.id}-dot-${index}`}
                        onClick={() => setActivePhoto(index)}
                        className="grid h-7 w-7 place-items-center rounded-full transition-all active:scale-95 touch-manipulation"
                        aria-label={`Foto ${index + 1}`}
                      >
                        <span
                          className={`h-2.5 rounded-full transition-all ${
                            activePhoto === index
                              ? 'w-6 bg-red-600'
                              : 'w-2.5 bg-white/70 hover:bg-white'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 z-20 h-1 bg-white/15">
                  <div
                    key={`${activeService}-${activePhoto}`}
                    className="service-progress h-full bg-red-600"
                  />
                </div>
              </div>
            </div>

            <div className="reveal-item flex flex-col gap-5">
              <div className="flex-1 rounded-[24px] border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/60 p-6 md:p-8 backdrop-blur-sm shadow-xl shadow-zinc-950/5">
                <span className="text-red-700 text-[11px] font-black uppercase tracking-[0.3em] block">
                  Detalhes do serviço
                </span>
                <p className="mt-4 min-h-[4.6rem] md:min-h-[5.2rem] text-zinc-600 dark:text-zinc-300 text-sm md:text-base leading-relaxed line-clamp-4">
                  {currentService.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {currentService.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-zinc-800 dark:border-white/10 dark:bg-white/[0.03] dark:text-white/90 text-sm font-semibold"
                    >
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-red-700 text-white">
                        <CheckIcon />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative overflow-hidden rounded-[24px] bg-zinc-950 p-6 md:p-7 text-white shadow-2xl shadow-zinc-950/20 dark:border dark:border-red-900/40">
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-red-700/35 blur-[70px]" />
                <p className="relative text-[11px] font-black uppercase tracking-[0.3em] text-red-400">
                  Orçamento rápido
                </p>
                <p className="relative mt-3 min-h-[2.5rem] md:min-h-[3rem] text-xl md:text-2xl font-black uppercase leading-[1] tracking-tighter line-clamp-2">
                  Fale com a JP sobre {currentService.title}
                </p>
                <div className="relative mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={serviceQuoteUrl}
                    onClick={(event) => trackWhatsAppClick(event, serviceQuoteUrl)}
                    className="inline-flex items-center justify-center gap-3 rounded-xl bg-red-700 px-6 py-3.5 text-[11px] font-black uppercase tracking-[0.18em] text-white transition-all hover:bg-red-600 active:scale-95"
                  >
                    Chamar no WhatsApp →
                  </a>
                  <a
                    href="#contato"
                    className="text-center text-[11px] font-bold uppercase tracking-[0.18em] text-white/65 transition-colors hover:text-white"
                  >
                    ou preencha o formulário
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="frota"
        className="section-reveal relative py-20 md:py-28 overflow-hidden bg-zinc-50 dark:bg-[#120507]"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-zinc-300 to-transparent dark:via-white/15" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(185,28,28,0.10),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(244,244,245,0.85)_100%)] dark:bg-[linear-gradient(135deg,rgba(185,28,28,0.22)_0%,rgba(24,24,27,0.25)_42%,rgba(8,3,4,0.6)_100%)] pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 md:mb-14">
            <div className="max-w-2xl">
              <h2 className="text-sm font-black text-red-700 dark:text-white uppercase tracking-[0.3em] mb-4">
                Frota
              </h2>
              <h3 className="text-3xl sm:text-5xl md:text-6xl font-black text-zinc-950 dark:text-white uppercase tracking-tighter leading-[0.95]">
                Veículos disponíveis para cada necessidade
              </h3>
            </div>

            <p className="max-w-md text-zinc-600 dark:text-white/80 text-sm md:text-base leading-relaxed font-medium border-l-2 border-red-700 dark:border-white pl-5">
              Double decks, ônibus rodoviários, vans e carro executivo prontos para levar seu grupo com conforto, segurança e pontualidade.
            </p>
          </div>

          <FleetShowcase />
        </div>
      </section>

      <section
        id="contato"
        className="section-reveal relative py-20 md:py-28 overflow-hidden bg-white dark:bg-[#100607] border-t border-zinc-200 dark:border-red-950/60"
      >
        <div className="contact-particles pointer-events-none absolute inset-0 opacity-60 dark:opacity-100">
          <span className="particle-up" style={{ left: '5%' }} />
          <span className="particle-left" style={{ left: '12%' }} />
          <span className="particle-right" style={{ left: '18%' }} />
          <span className="particle-sway" style={{ left: '24%' }} />
          <span className="particle-up" style={{ left: '31%' }} />
          <span className="particle-right" style={{ left: '38%' }} />
          <span className="particle-left" style={{ left: '45%' }} />
          <span className="particle-sway" style={{ left: '52%' }} />
          <span className="particle-up" style={{ left: '59%' }} />
          <span className="particle-left" style={{ left: '66%' }} />
          <span className="particle-right" style={{ left: '73%' }} />
          <span className="particle-sway" style={{ left: '80%' }} />
          <span className="particle-up" style={{ left: '87%' }} />
          <span className="particle-left" style={{ left: '93%' }} />
        </div>
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-red-900/10 to-transparent dark:from-red-700/15 pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[0.88fr_1.12fr] gap-8 md:gap-10 items-start">
            <div className="max-w-2xl">
              <h2 className="text-sm font-black text-red-700 uppercase tracking-[0.3em] mb-4">
                Contato
              </h2>
              <h3 className="text-3xl sm:text-5xl md:text-6xl font-black text-zinc-900 dark:text-white uppercase tracking-tighter leading-[0.95]">
                Vamos planejar seu trajeto
              </h3>
              <p className="mt-5 md:mt-6 text-zinc-500 dark:text-zinc-400 text-base md:text-lg max-w-xl leading-relaxed">
                Solicite um orçamento para excursões, fretamento, transfer, transporte executivo e viagens em grupo com atendimento rápido e personalizado.
              </p>

              <div className="mt-8 md:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-zinc-200 dark:border-red-900/35 p-5 bg-zinc-50 dark:bg-red-950/15 dark:shadow-lg dark:shadow-red-950/15">
                  <p className="text-[11px] font-black uppercase tracking-[0.25em] text-red-700 mb-2">
                    Atendimento
                  </p>
                  <p className="text-zinc-700 dark:text-zinc-300 text-sm leading-relaxed">
                    Resposta rápida para viagens, eventos, aeroporto e fretamento.
                  </p>
                </div>

                <div className="rounded-2xl border border-zinc-200 dark:border-red-900/35 p-5 bg-zinc-50 dark:bg-red-950/15 dark:shadow-lg dark:shadow-red-950/15">
                  <p className="text-[11px] font-black uppercase tracking-[0.25em] text-red-700 mb-2">
                    Cobertura
                  </p>
                  <p className="text-zinc-700 dark:text-zinc-300 text-sm leading-relaxed">
                    Vespasiano, BH e região, com atendimentos sob demanda.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border border-zinc-200 dark:border-red-900/40 bg-zinc-50 dark:bg-zinc-950/70 p-5 sm:p-6 md:p-8 shadow-sm dark:shadow-2xl dark:shadow-red-950/20">
              <form onSubmit={handleQuoteSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                <div className="md:col-span-1">
                  <label htmlFor="name" className="block text-[11px] font-black uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-2">
                    Nome
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Seu nome"
                    className="w-full h-14 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white outline-none focus:border-red-700 transition-colors"
                  />
                </div>

                <div className="md:col-span-1">
                  <label htmlFor="email" className="block text-[11px] font-black uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-2">
                    E-mail
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="seuemail@gmail.com"
                    className="w-full h-14 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white outline-none focus:border-red-700 transition-colors"
                  />
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="service" className="block text-[11px] font-black uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-2">
                    Serviço desejado
                  </label>
                  <select id="service" name="service" defaultValue="" className="w-full h-14 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white outline-none focus:border-red-700 transition-colors">
                    <option value="">Selecione um serviço</option>
                    <option value="Locação de Vans e Ônibus">Locação de Vans e Ônibus</option>
                    <option value="Excursões e Passeios">Excursões e Passeios</option>
                    <option value="Transfer para Aeroportos">Transfer para Aeroportos</option>
                    <option value="Eventos e Viagens em Grupo">Eventos e Viagens em Grupo</option>
                    <option value="Transporte Escolar/Empresarial">Transporte Escolar/Empresarial</option>
                    <option value="Transporte Executivo">Transporte Executivo</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="message" className="block text-[11px] font-black uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-2">
                    Mensagem
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    placeholder="Descreva sua necessidade..."
                    className="w-full px-4 py-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white outline-none focus:border-red-700 transition-colors resize-none"
                  />
                </div>

                <div className="md:col-span-2 flex pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center bg-red-700 hover:bg-red-800 text-white font-bold px-8 py-4 rounded-xl md:rounded-sm transition-all shadow-xl uppercase text-[11px] tracking-widest active:scale-95"
                  >
                    Chamar no WhatsApp
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-zinc-950 text-white border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 py-12 md:py-14">
          <div className="grid grid-cols-1 gap-10 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-4">
            <div className="flex flex-col items-center sm:items-start">
              <Image
                src="/logobranca.png"
                alt="JP Transportes e Viagens"
                width={98}
                height={40}
                className="mb-5 h-10 w-auto object-contain"
              />
              <p className="max-w-xs text-sm leading-relaxed text-white/65">
                Transporte, fretamento e viagens com conforto, segurança e profissionalismo.
              </p>
            </div>

            <div>
              <h4 className="text-[11px] font-black uppercase tracking-[0.25em] text-red-500 mb-4">
                Navegação
              </h4>
              <div className="space-y-3 text-sm text-white/70">
                <a href="#inicio" className="block hover:text-white transition-colors">Início</a>
                <a href="#solucoes" className="block hover:text-white transition-colors">Soluções</a>
                <a href="#servicos" className="block hover:text-white transition-colors">Serviços</a>
                <a href="#frota" className="block hover:text-white transition-colors">Frota</a>
                <a href="#contato" className="block hover:text-white transition-colors">Contato</a>
              </div>
            </div>

            <div>
              <h4 className="text-[11px] font-black uppercase tracking-[0.25em] text-red-500 mb-4">
                Serviços
              </h4>
              <div className="space-y-3 text-sm text-white/70">
                <p>Locação de Vans e Ônibus</p>
                <p>Excursões e Passeios</p>
                <p>Transfer para Aeroportos</p>
                <p>Eventos e Viagens em Grupo</p>
              </div>
            </div>

            <div>
              <h4 className="text-[11px] font-black uppercase tracking-[0.25em] text-red-500 mb-4">
                Contato
              </h4>
              <div className="space-y-3 text-sm text-white/70">
                <p>JP Transportes e Viagens</p>
                <p>Rua Caracas, 80 - Suely, Vespasiano - MG</p>
                <p>
                  <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    {whatsappDisplay}
                  </a>
                </p>
                <p>
                  <a href="mailto:jptransporteseviagens@gmail.com" className="hover:text-white transition-colors">
                    jptransporteseviagens@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center gap-3 border-t border-white/10 pt-6 text-center md:flex-row md:items-center md:justify-between md:text-left">
            <p className="text-[11px] md:text-xs uppercase tracking-[0.18em] text-white/60 leading-relaxed">
              © 2026 JP Transportes e Viagens. Todos os direitos reservados.
            </p>
            <p className="text-[11px] md:text-xs uppercase tracking-[0.18em] text-white/60 leading-relaxed">
              Site desenvolvido por{' '}
              <a
                href="https://devleaoagencia.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-red-400 transition-colors"
              >
                DevLeão
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
