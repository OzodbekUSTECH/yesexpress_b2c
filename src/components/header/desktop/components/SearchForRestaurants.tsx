'use client';

import { useState } from 'react';
import { Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';

const SearchForRestaurants = () => {
	const t = useTranslations('header');
	const [input, setInput] = useState('');
	const router = useRouter();

	return (
		<div className="ml-5 border-2 border-green-600 rounded-2xl grow shrink basis-[430px] max-w-[430px] overflow-hidden max-xl:hidden">
			<form
				className="flex w-full"
				action="#"
				onSubmit={(e) => e.preventDefault()} // prevent reload
			>
				<div className="flex items-center gap-3 p-3 w-full">
					<Search color="green" />
					<input
						id="restaurant-search"
						className="focus:outline-none w-full h-full truncate placeholder:opacity-100 focus:placeholder:opacity-0"
						type="text"
						placeholder={t('search')}
						value={input}
						onChange={(e) => setInput(e.target.value)}
					/>
				</div>

				<button
					onClick={() => {
						if (input) {
							router.push(`/search?search=${input.toLowerCase()}`);
						}
					}}
					type="submit"
					className="px-5 bg-green-600 text-white opacity-90 hover:opacity-100 transition-opacity duration-200 cursor-pointer"
				>
					{t('search')}
				</button>
			</form>
		</div>
	);
};

export default SearchForRestaurants;
