'use client';

import AddressDropDown from "./components/AddressDropdown";
import LanguageDropdown from "./components/LanguageDropdown";
import BusketDropdown from "./components/BusketDropdown";
import ProfileDropdown from "./components/ProfileDropdown";
import SearchForRestaurants from "./components/SearchForRestaurants";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/src/lib/store/store";
import {Dialog, DialogContent, DialogTitle} from "@mui/material";
import LogInForm from "@/src/components/authorization/LogInForm";
import Image from 'next/image'
import {useTranslations} from "next-intl";

const Header = () => {
	const [isScrolled, setIsScrolled] = useState(false);
	const cart = useSelector((state: RootState) => state.cart);
	const user = useSelector((state: RootState) => state.user);
	const [open, setOpen] = useState(false);
	const t = useTranslations('header')

	const [mounted, setMounted] = useState(false);
	useEffect(() => {
		setMounted(true);
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 30);
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	useEffect(() => {
		setOpen(false)
	}, [user.phone_number]);

	if (!mounted) return null;

	return (
		<header className={`header-wrapper ${isScrolled ? "shadow-md outline-none" : "shadow-none"}`}>
			<div className="flex items-center gap-5 grow max-xl:gap-1">
				<Link href="/">
					<Image width={70} height={70} src="/logo.png" alt="header-logo" />
				</Link>
				<SearchForRestaurants />
				<AddressDropDown openLogInDialog={() => setOpen(true)} />
			</div>

			<div className="flex items-center 2xl:gap-8 gap-5 flex-none">
				<LanguageDropdown />
				{cart.items.length > 0 && <BusketDropdown user={user} openLogInDialog={() => setOpen(true)} />}
				<ProfileDropdown openLogInDialog={() => setOpen(true)} />
			</div>
			<Dialog open={open} onClose={() => setOpen(false)}>
				<DialogTitle>{t('logIn')}</DialogTitle>
				<DialogContent>
					<LogInForm />
				</DialogContent>
			</Dialog>
		</header>
	);
};

export default Header;
