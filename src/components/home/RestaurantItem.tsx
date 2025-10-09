import { CarFront, Star } from "lucide-react";
import Link from "next/link";
import { institutionType } from "@/src/types";
import Image from 'next/image';

interface IProps {
	institution: institutionType;
}

const RestaurantItem = ({ institution }: IProps) => {
	const isOpen = institution?.is_open;
	const isOpenBySchedule = institution?.is_open_by_schedule;
	const startTime = institution?.start_time?.slice(0, 5); // "HH:MM"

	const isClosed =
		!isOpen || (isOpen && isOpenBySchedule === false);

	const content = (
		<div className="flex flex-col gap-2 cursor-default">
			<div className="relative h-[200px] overflow-hidden rounded-2xl group">
				<Image
					src={institution?.image}
					alt="food-jpg"
					fill
					sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
					className="object-cover"
				/>
				{/* Dark overlay if closed */}
				{isClosed && (
					<div className="absolute inset-0 bg-black/60 transition-colors duration-300 text-white flex items-center justify-center">
						<span>Заведение закрыто до {startTime}</span>
					</div>
				)}
			</div>

			<div className="px-2 space-y-1.5">
				<div className="flex items-center justify-between">
					<h5 className="font-medium">{institution?.name}</h5>
					<div className="flex items-center gap-2">
						<Star size={16} fill="black" />
						<span className="text-sm">{institution?.rating}</span>
					</div>
				</div>
				<div className="flex items-center gap-1">
					<CarFront size={20} />
					<span className="text-sm">{institution?.min_delivery_time} - {institution?.max_delivery_time} min</span>
				</div>
			</div>
		</div>
	);

	return (
		<div className="w-full">
			{!isClosed ? (
				<Link href={`/ru/institution/${institution.id}/`} className="cursor-pointer">
					{content}
				</Link>
			) : (
				<div className="pointer-events-none cursor-not-allowed">
					{content}
				</div>
			)}
		</div>
	);
};

export default RestaurantItem;
