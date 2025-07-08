'use client';

import { ArrowLeft, Info, Star, Truck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import RestaurantBadge from "@/src/components/restaurant/RestaurantBadge";
import RestaurantCart from "@/src/components/restaurant/desktop/RestaurantCart";
import { institutionType, categoryType, productType } from "@/src/types";
import Image from "next/image";

interface Props {
	institution: institutionType;
	categories: categoryType[];
	productsByCategory: Record<string, categoryType>;
}

export default function InstitutionPageClient({
												  institution,
												  categories,
												  productsByCategory,
											  }: Props) {
	const sidebarRef = useRef<HTMLDivElement | null>(null);
	const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
	const [activeCategory, setActiveCategory] = useState<number | null>(null);

	const scrollToCategory = (id: number) => {
		const el = sectionRefs.current[id];
		if (el) {
			el.scrollIntoView({ behavior: "smooth", block: "start" });
		}
	};

	// IntersectionObserver logic
	useEffect(() => {
		const handleScroll = () => {
			let closestSectionId: number | null = null;
			let minDistance = Number.POSITIVE_INFINITY;

			Object.entries(sectionRefs.current).forEach(([id, el]) => {
				if (!el) return;

				const rect = el.getBoundingClientRect();
				const offset = Math.abs(rect.top - 120);

				if (offset < minDistance) {
					minDistance = offset;
					closestSectionId = Number(id);
				}
			});

			if (closestSectionId !== null && closestSectionId !== activeCategory) {
				setActiveCategory(closestSectionId);
			}
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		handleScroll();

		return () => window.removeEventListener("scroll", handleScroll);
	}, [activeCategory]);

	return (
		<div className="bg-gray-100 h-full">
			{/* Mobile Category Selector */}
			<div className="lg:hidden fixed top-[72px] left-0 right-0 z-30 bg-white shadow-md px-4 py-2">
				<div className="flex gap-2 overflow-x-auto scrollbar-none">
					{categories.map(({ id, name_ru }) => (
						<button
							key={id}
							onClick={() => scrollToCategory(id)}
							className={`
								flex-shrink-0 px-4 py-2 rounded-full border 
								text-sm font-medium transition
								${activeCategory === id
								? "bg-green-600 text-white"
								: "bg-white text-green-600 border-green-600"
							}
							`}
						>
							{name_ru}
						</button>
					))}
				</div>
			</div>

			{/* Main Layout */}
			<div className="lg:container mx-auto lg:pt-30 px-5 pt-[72px] flex gap-20">
				{/* Sidebar (only on desktop) */}
				<aside className="w-55 relative hidden lg:block" ref={sidebarRef}>
					<div className="fixed  w-55">
						<Link className="restaurant-back-button" href={"/"}>
							<ArrowLeft size={20} className="cursor-pointer rounded-full" />
							<span className="font-medium">All restaurants</span>
						</Link>

						<nav className="mt-8">
							<h3 className="font-medium text-2xl">Menu</h3>
							<ul className="list-none space-y-2 select-none overflow-y-auto">
								{institution.category_set.map(({ id, name_ru }) => (
									<li
										key={id}
										onClick={() => scrollToCategory(id)}
										className={`restaurant-sidebar-link ${
											activeCategory === id
												? "bg-white text-black font-semibold"
												: "text-gray-700 hover:bg-white"
										}`}
									>
										{name_ru}
									</li>
								))}
							</ul>
						</nav>
					</div>
				</aside>

				{/* Main Content */}
				<div className="grow pb-10">
					{/* Header Image */}
					<div className="relative group lg:h-[380px] h-[300px] w-full rounded-3xl overflow-hidden">
						<Image
							style={{ objectFit: "cover" }}
							priority
							fill
							src={institution.image}
							alt="restaurant-bg"
						/>
						<div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent"></div>
						<div className="absolute top-[50%] max-mobile-l:top-[70%] lg:left-10 left-4">
							<h2 className="text-6xl font-bold text-white">{institution.name}</h2>
							<div className="mt-6 items-center gap-2 mobile-l:flex hidden">
								<RestaurantBadge icon={Truck} iconSize={25} title="15-25" subtitle="min" />
								<RestaurantBadge icon={Star} iconSize={25} title={String(institution.rating)} />
								<div className="flex items-center gap-2 bg-gray-200 opacity-90 px-5 py-2 rounded-2xl">
									<Info size={40} />
								</div>
							</div>
						</div>
					</div>

					{/* Menu Sections */}
					{categories.map(({ id, name_ru }) => (
						<div
							key={id}
							data-id={id}
							ref={(el) => {
								sectionRefs.current[id] = el;
							}}
							className="mt-5 space-y-5 mb-10 scroll-mt-[120px]"
						>
							<h2 className="text-4xl font-bold">{name_ru}</h2>
							<div
								className="
								  mt-4 grid gap-y-[16px] gap-x-[16px]
								  max-md:gap-y-[8px]
								  max-md:gap-x-[8px]
								  grid-cols-4
								  max-lg:grid-cols-3
								  max-md:grid-cols-2
								"
							>
								{productsByCategory?.[id]?.product_set.map((prod: productType) => (
									<RestaurantCart product={prod} key={prod.id} institutionId={institution.id} />
								))}
							</div>

						</div>
					))}
				</div>
			</div>
		</div>
	);
}
