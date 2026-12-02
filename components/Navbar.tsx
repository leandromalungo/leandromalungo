'use client';

function LeandroMark() {
	return (
		<svg viewBox="0 0 48 48" role="img" aria-labelledby="leandro-mark-title" className="h-10 w-10 shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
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
			<div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-8 lg:h-[88px] lg:px-10">
				<a href="#hero" aria-label="Leandro Malungo — início" className="flex min-w-0 shrink items-center gap-2.5 text-[#141414]">
					<LeandroMark />
					<span className="truncate text-[15px] font-bold tracking-[-0.045em] sm:text-[17px]">Leandro Malungo</span>
				</a>
				<a
					href="/cv-leandro-malungo.pdf"
					download
					className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#171716] px-4 py-2.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#343431] sm:px-5 sm:text-[13px]"
				>
					Baixar CV
					<svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
						<path d="M10 2.75v9.5m0 0 3.5-3.5M10 12.25l-3.5-3.5M3.75 13.75v2.5h12.5v-2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
					</svg>
				</a>
			</div>
		</header>
	);
}
