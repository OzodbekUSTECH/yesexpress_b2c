'use client'

import {
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";
import { DropdownMenuGroup } from "@radix-ui/react-dropdown-menu";
import { UserPen } from "lucide-react";
import DropdownMenuOverlay from "../overlay/DropdownMenuOverlay";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/src/lib/store/store";
import { clearUser } from "@/src/lib/store/features/userSlice";
import {useTranslations} from "next-intl";

const ProfileDropdown = ({openLogInDialog}: {openLogInDialog: () => void}) => {
	const dispatch = useDispatch();
	const t = useTranslations('header')

	// ✅ Always get fresh user from Redux
	const user = useSelector((state: RootState) => state.user);

	async function logoutUser() {
		try {
			// 1. Remove token cookie via API route
			await fetch('/api/remove-token', {
				method: 'POST',
			});

			// 2. Remove user from localStorage
			localStorage.removeItem('user');

			// 3. Clear Redux state
			dispatch(clearUser());

		} catch (error) {
			console.error('Logout failed:', error);
		}
	}

	return (
		<DropdownMenuOverlay>
			<DropdownMenuTrigger asChild>
				<button className="bg-green-600 rounded-full p-2 cursor-pointer max-xl:p-1">
					<UserPen color="white" className={'w-[40px] h-[40px] max-xl:w-[25px] max-xl:h-[25px]'} />
				</button>
			</DropdownMenuTrigger>

			{user.phone_number ? (
				<DropdownMenuContent align="end" className="p-4 rounded-3xl">
					<DropdownMenuLabel className="w-[300px] flex flex-col items-start gap-3 px-2 py-3 rounded-2xl">
						<h3 className="font-medium text-lg">{user.first_name} {user.last_name}</h3>
						<h3 className="font-medium text-lg">{user.phone_number}</h3>
					</DropdownMenuLabel>
					<DropdownMenuSeparator />
					<DropdownMenuGroup className="space-y-2">
						<DropdownMenuItem>
							<Link className="block w-full" href="/orders">
								<span className="text-lg">{t('orders')}</span>
							</Link>
						</DropdownMenuItem>
						<DropdownMenuItem onClick={logoutUser}>
							<span className="text-lg">{t('logOut')}</span>
						</DropdownMenuItem>
					</DropdownMenuGroup>
				</DropdownMenuContent>
			) : (
				<DropdownMenuContent align="end" className="p-4 rounded-3xl">
					<DropdownMenuGroup className="space-y-2">
						<DropdownMenuItem onClick={() => openLogInDialog()}>
							<span className="text-lg">{t('logIn')}</span>
						</DropdownMenuItem>
					</DropdownMenuGroup>
				</DropdownMenuContent>
			)}


		</DropdownMenuOverlay>
	);
};

export default ProfileDropdown;
