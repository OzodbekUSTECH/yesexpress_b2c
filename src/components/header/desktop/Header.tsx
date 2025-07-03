'use client';

import AddressDropDown from "./components/AddressDropdown";
import LanguageDropdown from "./components/LanguageDropdown";
import BusketDropdown from "./components/BusketDropdown";
import ProfileDropdown from "./components/ProfileDropdown";
import SearchForRestaurants from "./components/SearchForRestaurants";

import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";
import {useGetUserInfoQuery} from "@/src/lib/store/slices/UserSlice";
import {useSelector} from "react-redux";
import { RootState } from "@/src/lib/store/store";
const Header = () => {
	const [isScrolled, setIsScrolled] = useState(false);
	const {data: user} = useGetUserInfoQuery()
	const cart = useSelector((state: RootState) => state.cart);

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 30);
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	console.log(cart)

	return (
		<header
			className={`header-wrapper ${
				isScrolled
					? "shadow-md outline-none"
					: " shadow-none"
			}`}
		>
			<div className="flex items-center gap-5 grow">
				<Link href="/">
					<Image
						width={70}
						height={70}
						src="/logo.png"
						alt="header-logo"
					/>
				</Link>

				<SearchForRestaurants />
				<AddressDropDown />
			</div>

			<div className="flex items-center 2xl:gap-8 gap-5 flex-none">
				<LanguageDropdown />
				{cart.items.length > 0 && (<BusketDropdown />)}
				<ProfileDropdown user={user} />
			</div>
		</header>
	);
};

export default Header;
