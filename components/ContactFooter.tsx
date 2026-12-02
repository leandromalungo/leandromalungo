'use client';

import { Facebook, Github, Instagram, Linkedin, MapPin } from 'lucide-react';
import {
	FACEBOOK_PROFILE_URL, GITHUB_PROFILE_URL, INSTAGRAM_PROFILE_URL,
	LINKEDIN_PROFILE_URL,
} from '@/lib/portfolio-data';

export default function ContactFooter() {
	return (
		<footer className="bg-white py-8 sm:py-10">
			<div className="max-w-[1160px] mx-auto px-4 sm:px-6">
				<div className="flex flex-col gap-5">
					<div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
						<p className="text-xs text-neutral-500">© {new Date().getFullYear()} Leandro Malungo. Todos os direitos reservados.</p>
						<nav aria-label="Redes sociais" className="flex items-center gap-2 text-[#555]">
							<a href={LINKEDIN_PROFILE_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn" className="rounded-full border border-black/10 p-2.5 transition-colors hover:bg-black hover:text-white"><Linkedin className="h-4 w-4" /></a>
							<a href={INSTAGRAM_PROFILE_URL} target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram" className="rounded-full border border-black/10 p-2.5 transition-colors hover:bg-black hover:text-white"><Instagram className="h-4 w-4" /></a>
							<a href={FACEBOOK_PROFILE_URL} target="_blank" rel="noreferrer" aria-label="Facebook" title="Facebook" className="rounded-full border border-black/10 p-2.5 transition-colors hover:bg-black hover:text-white"><Facebook className="h-4 w-4" /></a>
							<a href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub" className="rounded-full border border-black/10 p-2.5 transition-colors hover:bg-black hover:text-white"><Github className="h-4 w-4" /></a>
						</nav>
					</div>
					<div className="flex flex-col items-center justify-between gap-2 border-t border-black/[0.06] pt-4 text-[11px] text-neutral-400 sm:flex-row">
						<p className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />Luanda, Angola · Disponível para colaboração internacional</p>
						<p>Desenvolvido por Leandro Malungo</p>
					</div>
				</div>
			</div>
		</footer>
	);
}
