'use client';

import { Facebook, Instagram, Linkedin } from 'lucide-react';
import { EMAIL_ADDRESS, FACEBOOK_PROFILE_URL, INSTAGRAM_PROFILE_URL, LINKEDIN_PROFILE_URL } from '@/lib/portfolio-data';

function LeandroMark() {
	return (
		<svg
			viewBox="0 0 48 48"
			role="img"
			aria-labelledby="leandro-mark-title"
			className="h-10 w-10 shrink-0"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<title id="leandro-mark-title">Símbolo LM — Leandro Malungo</title>
			<rect x="1" y="1" width="46" height="46" rx="15" fill="#171716" />
			<path d="M12 12V34H24" stroke="#F7F7F5" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
			<path d="M24 34V19L31 27L38 19V34" stroke="#F7F7F5" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
			<circle cx="37.5" cy="11" r="3" fill="#D58C4D" />
		</svg>
	);
}

export default function Navbar() {
	return (
		<header className="relative z-40 w-full bg-[#F7F7F5]">
			<div className="mx-auto flex min-h-[76px] max-w-[1320px] flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3 sm:h-[76px] sm:flex-nowrap sm:gap-4 sm:px-8 sm:py-0 lg:h-[88px] lg:px-10">
				<a
					href="#hero"
					aria-label="Leandro Malungo — início"
					className="order-1 flex shrink-0 items-center gap-2.5 text-[#141414]"
				>
					<LeandroMark />
					<span className="text-[15px] font-bold tracking-[-0.045em] sm:text-[17px]">Leandro Malungo</span>
				</a>

				<nav aria-label="Redes sociais" className="order-3 flex w-full shrink-0 items-center justify-center gap-3 text-[#5C5B58] sm:order-2 sm:w-auto sm:gap-4">
					<a href={LINKEDIN_PROFILE_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn" className="rounded-full p-2 transition-colors hover:bg-black/5 hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414]"><Linkedin className="h-[18px] w-[18px]" /></a>
					<a href={INSTAGRAM_PROFILE_URL} target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram" className="rounded-full p-2 transition-colors hover:bg-black/5 hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414]"><Instagram className="h-[18px] w-[18px]" /></a>
					<a href={FACEBOOK_PROFILE_URL} target="_blank" rel="noreferrer" aria-label="Facebook" title="Facebook" className="rounded-full p-2 transition-colors hover:bg-black/5 hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414]"><Facebook className="h-[18px] w-[18px]" /></a>
				</nav>

				<a
					href={`mailto:${EMAIL_ADDRESS}`}
					className="order-2 inline-flex shrink-0 items-center justify-center rounded-full bg-[#141414] px-4 py-2.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#343434] sm:order-3 sm:px-6 sm:py-3 sm:text-[13px]"
				>
					Vamos conversar
				</a>
			</div>
		</header>
	);
}
