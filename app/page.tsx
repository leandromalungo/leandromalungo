'use client';

import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';

export default function Home() {
	return (
		<div className="min-h-screen bg-[#F7F7F5] text-[#141414] overflow-x-clip">
			<Navbar />
			<main>
				<HeroSection />
			</main>
		</div>
	);
}
