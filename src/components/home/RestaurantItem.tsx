import { CarFront, Star } from "lucide-react";
import Link from "next/link";
import {institutionType} from "@/src/types";
import Image from 'next/image'


const IMG_HEIGHT = 200;

interface IProps {
	institution: institutionType;
}

const RestaurantItem = (props: IProps) => {

	return (
		<div className="w-full">
			<Link href={`/ru/institution/${props.institution.id}/`}>
				<div className="flex flex-col gap-2">
					<div
						style={{ height: IMG_HEIGHT }}
						className="food-img-wrapper group"
					>
						<Image
							src={props?.institution?.image}
							alt="food-jpg"
							fill
							sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
							style={{ objectFit: 'cover' }}
						/>
						<div className="food-img-overlay" />
					</div>
					<div className="px-2 space-y-1.5">
						<div className="flex items-center justify-between">
							<h5 className="font-medium">{props?.institution?.name}</h5>
							<div className="flex items-center gap-2">
								<Star size={16} fill="black" />
								<span className="text-sm">4.7</span>
							</div>
						</div>
						<div className="flex items-center gap-1">
							<CarFront size={20} />
							<span className="text-sm">15 - 25 min</span>
						</div>
					</div>
				</div>
			</Link>
		</div>
	);
};

export default RestaurantItem;
