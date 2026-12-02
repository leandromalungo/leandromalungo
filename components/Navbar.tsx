'use client';

import { EMAIL_ADDRESS, GITHUB_PROFILE_URL, INSTAGRAM_PROFILE_URL, LINKEDIN_PROFILE_URL } from '@/lib/portfolio-data';

export default function Navbar() {
	return (
		<header className="relative z-40 w-full bg-[#F7F7F5]">
			<div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[88px] lg:px-10">
				<a
					href="#hero"
					aria-label="Leandro Malungo — início"
					className="flex shrink-0 items-center gap-2.5 text-[#141414]"
				>
					<span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#141414] text-[11px] font-bold tracking-[-0.06em] text-white">
						LM
					</span>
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
