'use client';

import { motion } from 'motion/react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { EMAIL_ADDRESS, GITHUB_PROFILE_URL } from '@/lib/portfolio-data';

// Replace these files in /public/logos when the official PNG assets are ready.
// The wordmark remains visible until its corresponding PNG is added.
const EXPERIENCE_LOGOS = [
	{ name: 'Zanecom', src: 'https://www.google.com/s2/favicons?domain=zanecom.ao&sz=128', className: 'max-w-[112px]' },
	{ name: 'Mundo da Tecnologia', src: 'https://mundotec.ao/wp-content/uploads/2024/12/cropped-cropped-LOGO-PNG-1.png', className: 'max-w-[94px]' },
	{ name: 'EcoAngola', src: 'https://www.google.com/s2/favicons?domain=ecoangola.com&sz=128', className: 'max-w-[112px]' },
	{ name: 'PodNerd', src: '/logos/podnerd.svg', className: 'max-w-[132px]' },
	{ name: 'ADN Developer', src: 'https://www.google.com/s2/favicons?domain=adndeveloper.com&sz=128', className: 'max-w-[112px]' },
	{ name: 'HAGRIA Labs', src: 'https://www.google.com/s2/favicons?domain=hagrialabs.com&sz=128', className: 'max-w-[112px]' },
	{ name: 'Global Shapers Community', src: 'https://commons.wikimedia.org/wiki/Special:Redirect/file/Global_Shapers_Logo.svg', className: 'max-w-[112px]' },
] as const;

export default function HeroSection() {
	return (
		<section id="hero" className="scroll-mt-8 bg-[#F7F7F5]">
			<div className="mx-auto max-w-[1320px] px-5 pb-12 pt-8 sm:px-8 sm:pb-14 sm:pt-10 lg:px-10 lg:pt-12">
				<div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10 xl:gap-14">
					<motion.div
						initial={{ opacity: 0, y: 18 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.55 }}
						className="max-w-[590px] py-2 lg:py-8"
					>
						<p className="mb-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.19em] text-[#77736C] sm:text-xs">
							<span className="h-2 w-2 rounded-full bg-[#D58C4D]" />
							Software Developer · Technology Founder
						</p>

						<h1 className="max-w-[620px] text-[clamp(3.15rem,6.2vw,5.65rem)] font-semibold leading-[0.98] tracking-[-0.075em] text-[#171716]">
							Construo tecnologia para resolver problemas reais.
						</h1>

						<p className="mt-7 max-w-[510px] text-[15px] leading-[1.75] text-[#5E5C57] sm:text-[16px]">
							Sou Leandro Malungo, desenvolvedor de software e empreendedor angolano. Crio produtos digitais que aproximam engenharia de software, inteligência artificial e visão de produto.
						</p>

						<div className="mt-8 flex flex-wrap items-center gap-4">
							<a
								href={`mailto:${EMAIL_ADDRESS}`}
								className="inline-flex items-center gap-4 rounded-full bg-[#171716] py-1.5 pl-6 pr-2 text-[13px] font-semibold text-white transition-transform hover:-translate-y-0.5"
							>
								Vamos conversar
								<span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#171716]">
									<ArrowUpRight className="h-4 w-4" />
								</span>
							</a>

							<a
								href={GITHUB_PROFILE_URL}
								target="_blank"
								rel="noreferrer"
								className="text-[13px] font-semibold text-[#4F4D48] underline decoration-black/20 underline-offset-4 transition-colors hover:text-black"
							>
								Explorar projectos
							</a>
						</div>

						<div className="mt-7 inline-flex items-center gap-2 text-[12px] font-medium text-[#77736C]">
							<MapPin className="h-4 w-4" />
							Luanda, Angola · A construir com visão global
						</div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, y: 14 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.08 }}
						className="grid auto-rows-[minmax(180px,1fr)] grid-cols-2 gap-3 sm:auto-rows-[minmax(205px,1fr)] lg:auto-rows-[minmax(205px,1fr)] lg:grid-cols-3"
					>
						<div className="relative row-span-2 min-h-[380px] overflow-hidden rounded-[1.65rem] bg-[#E5E3DE] sm:min-h-[425px] lg:min-h-[430px]">
							<img
								src="/1.jpg"
								alt="Leandro Malungo"
								className="absolute inset-0 h-full w-full object-cover object-top"
							/>
							<div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/95 px-4 py-3 shadow-sm backdrop-blur-sm sm:inset-x-4 sm:bottom-4">
								<p className="text-[14px] font-bold tracking-[-0.035em] text-[#171716] sm:text-[15px]">Leandro Malungo</p>
								<p className="mt-0.5 text-[11px] text-[#77736C] sm:text-xs">Software Developer · Founder</p>
							</div>
						</div>

						<div className="relative flex min-h-[180px] flex-col justify-between overflow-hidden rounded-[1.65rem] bg-[#DDEEDB] p-5 sm:min-h-[205px] sm:p-6">
							<div className="absolute -right-10 -top-12 h-36 w-36 rounded-full border-[24px] border-white/20" />
							<h2 className="relative max-w-[190px] text-[clamp(1.2rem,2vw,1.65rem)] font-semibold leading-[1.08] tracking-[-0.06em] text-[#253A2A]">
								Do conceito à execução.
							</h2>
							<p className="relative max-w-[220px] text-[12px] leading-[1.55] text-[#405747] sm:text-[13px]">
								Transformo desafios em experiências digitais claras, úteis e preparadas para crescer.
							</p>
						</div>

						<div className="relative flex min-h-[180px] flex-col justify-between overflow-hidden rounded-[1.65rem] bg-[#ECEBE7] p-5 sm:min-h-[205px] sm:p-6">
							<span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#77736C]">Onde estou</span>
							<div>
								<p className="text-[clamp(1.25rem,2vw,1.7rem)] font-semibold leading-[1.05] tracking-[-0.06em] text-[#242321]">Luanda, Angola</p>
								<p className="mt-2 text-[12px] leading-[1.5] text-[#77736C]">Perspectiva local. Ambição global.</p>
							</div>
						</div>

						<div className="relative flex min-h-[180px] flex-col justify-between overflow-hidden rounded-[1.65rem] bg-[#DCD2EF] p-5 sm:min-h-[205px] sm:p-6">
							<div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/20" />
							<h2 className="relative max-w-[190px] text-[clamp(1.2rem,2vw,1.65rem)] font-semibold leading-[1.08] tracking-[-0.06em] text-[#382C50]">
								Founder & builder.
							</h2>
							<p className="relative max-w-[220px] text-[12px] leading-[1.55] text-[#514468] sm:text-[13px]">
								A desenvolver projectos de tecnologia e comunidades através da HAGRIA Labs e da ADN Developer.
							</p>
						</div>

						<div className="relative flex min-h-[180px] flex-col justify-between overflow-hidden rounded-[1.65rem] bg-[#F2B27F] p-5 sm:min-h-[205px] sm:p-6">
							<div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border-[22px] border-white/20" />
							<h2 className="relative max-w-[190px] text-[clamp(1.2rem,2vw,1.65rem)] font-semibold leading-[1.08] tracking-[-0.06em] text-[#503522]">
								Software, dados e IA.
							</h2>
							<p className="relative max-w-[220px] text-[12px] leading-[1.55] text-[#68482F] sm:text-[13px]">
								Tecnologia aplicada a problemas reais, pessoas e oportunidades.
							</p>
						</div>
					</motion.div>
				</div>

				<div className="mt-12 border-t border-black/[0.08] pt-6 sm:mt-16 sm:pt-8">
					<p className="mb-6 text-center text-[9px] font-semibold uppercase tracking-[0.14em] text-[#96928B] sm:mb-7 sm:text-[11px] sm:tracking-[0.17em]">
						Organizações, projectos e comunidades do meu percurso
					</p>
					<div className="mx-auto grid w-full max-w-[1050px] grid-cols-2 items-center justify-items-center gap-x-3 gap-y-5 min-[420px]:grid-cols-3 sm:grid-cols-4 sm:gap-x-5 sm:gap-y-7 lg:grid-cols-7 lg:gap-x-4">
						{EXPERIENCE_LOGOS.map(({ name, src, className }) => (
							<div key={name} className="flex min-h-[58px] w-full min-w-0 items-center justify-center px-1 sm:min-h-[68px] sm:px-2">
								<img
									src={src}
									alt={`Logótipo de ${name}`}
									loading="lazy"
									referrerPolicy="no-referrer"
									className={`h-auto max-h-10 w-auto object-contain grayscale opacity-75 transition duration-200 hover:grayscale-0 hover:opacity-100 sm:max-h-12 ${className}`}
									onError={(event) => {
										const fallback = event.currentTarget.nextElementSibling as HTMLElement | null;
										event.currentTarget.style.display = 'none';
										if (fallback) fallback.style.display = 'inline-flex';
									}}
								/>
								<span className="hidden max-w-[145px] items-center justify-center text-center text-[11px] font-bold leading-tight tracking-[-0.04em] text-[#77746E] sm:text-[13px]">
									{name}
								</span>
							</div>
						))}
					</div>
				</div>
				</div>
			</div>
		</section>
	);
}
