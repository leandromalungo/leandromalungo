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
			<div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[88px] lg:px-10">
				<a
					href="#hero"
					aria-label="Leandro Malungo — início"
					className="flex shrink-0 items-center gap-2.5 text-[#141414]"
				>
					<LeandroMark />
					<span className="text-[15px] font-bold tracking-[-0.045em] sm:text-[17px]">Leandro Malungo</span>
				</a>

				<nav aria-label="Redes e presença online" className="hidden items-center gap-8 text-[13px] font-medium text-[#5C5B58] md:flex">
					<a href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer" className="transition-colors hover:text-black">GitHub</a>
					<a href={LINKEDIN_PROFILE_URL} target="_blank" rel="noreferrer" className="transition-colors hover:text-black">LinkedIn</a>
					<a href={INSTAGRAM_PROFILE_URL} target="_blank" rel="noreferrer" className="transition-colors hover:text-black">Instagram</a>
				</nav>

				<a
					href={`mailto:${EMAIL_ADDRESS}`}
					className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#141414] px-5 py-3 text-[12px] font-semibold text-white transition-colors hover:bg-[#343434] sm:px-6 sm:text-[13px]"
				>
					Vamos conversar
				</a>
			</div>
		</header>
	);
}
