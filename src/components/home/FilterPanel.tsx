"use client";

import { useEffect, useRef } from "react";
import { ArrowUpNarrowWide } from "lucide-react";
import { institutionCategory } from "@/src/types";
import Image from 'next/image'


interface FilterPanelProps {
	setActiveCategory: (value: number) => void;
	activeCategory: number;
	categories: institutionCategory[] | undefined;
}

export default function FilterPanel({ activeCategory, setActiveCategory, categories }: FilterPanelProps) {
	const containerRef = useRef<HTMLDivElement>(null);

	const toggleFilter = (newCategory: number) => {
		setActiveCategory(newCategory);
	};

	useEffect(() => {
		const el = containerRef.current;
		if (!el) return;

		const handleWheel = (e: WheelEvent) => {
			// Only redirect vertical scrolling if horizontal scrolling is possible
			if (el.scrollWidth > el.clientWidth) {
				e.preventDefault();
				el.scrollLeft += e.deltaY;
			}
		};

		el.addEventListener("wheel", handleWheel, { passive: false });
		return () => el.removeEventListener("wheel", handleWheel);
	}, []);

	return (
		<div className="my-8 md:my-4">
			<h3 className="flex items-center gap-2 text-black mb-4 max-sm:hidden">
				<ArrowUpNarrowWide size={35} />
				<span className="home-title">Sorting</span>
			</h3>

			<div ref={containerRef} className="filter-items">
				{categories?.map((option: institutionCategory) => (
					<button
						key={option.id}
						onClick={() => toggleFilter(option.id)}
						className="filter-item"
					>
						<Image
							src={option.image}
							width={64}
							height={64}
							alt="icon"
							className="w-16 h-16 sm:w-14 sm:h-14 max-sm:w-10 max-sm:h-10"
						/>
						<span
							className={`text-lg sm:text-base max-sm:text-sm rounded-xl py-1 px-3 max-sm:px-2 max-sm:py-0.5 ${
								activeCategory === option.id
									? "bg-[#54B24E] text-white"
									: "bg-white"
							}`}
						>
							{option.title_ru}
						</span>
					</button>
				))}
			</div>
		</div>
	);
}
