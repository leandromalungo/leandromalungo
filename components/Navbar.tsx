'use client';

import { EMAIL_ADDRESS, GITHUB_PROFILE_URL, LINKEDIN_PROFILE_URL } from '@/lib/portfolio-data';

export default function Navbar() {
	return (
		<header className="sticky top-0 z-40 w-full bg-[#F7F7F5]/95 backdrop-blur-md border-b border-black/[0.06]">
			<div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
				<a href="#hero" className="flex items-center gap-2 text-[#141414] font-bold tracking-tight">
					<span className="w-7 h-7 rounded-full bg-[#141414] text-white flex items-center justify-center text-xs">LM</span>
					<span>Leandro Malungo</span>
				</a>
				<nav aria-label="Navegação principal" className="hidden sm:flex items-center gap-5 text-[12px] font-medium text-[#555555]">
					<a href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer" className="hover:text-black">GitHub</a>
					<a href={LINKEDIN_PROFILE_URL} target="_blank" rel="noreferrer" className="hover:text-black">LinkedIn</a>
					<a href="/cv" className="hover:text-black">CV</a>
				</nav>
				<a href={`mailto:${EMAIL_ADDRESS}`} className="bg-[#141414] hover:bg-neutral-800 text-white text-xs font-medium px-5 py-2.5 rounded-full">Vamos conversar</a>
			</div>
		</header>
	);
}
