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
import {userType} from "@/src/types"; // ✅ FIXED

interface IUser {
	user: userType | undefined
}

const ProfileDropdown = ({user}: IUser) => {


	return (
		<DropdownMenuOverlay>
			<DropdownMenuTrigger className="">
				<Link
					href="/"
					className="block bg-green-600 rounded-full p-2 cursor-pointer"
				>
					<UserPen color="white" height={40} width={40} />
				</Link>
			</DropdownMenuTrigger>
			{user && (
				<DropdownMenuContent align="end" className="p-4 rounded-3xl">
					<DropdownMenuLabel className="w-[300px] flex flex-col items-start gap-3 px-2 py-3 rounded-2xl">
						<h3 className="font-medium text-lg">{user?.first_name} {user?.last_name}</h3>
						<h3 className="font-medium text-lg">{user?.phone_number}</h3>
					</DropdownMenuLabel>
					<DropdownMenuSeparator />
					<DropdownMenuGroup className="space-y-2">
						<DropdownMenuItem>
							<Link className="block w-full" href="/">
								<span className="text-lg">Профиль</span>
							</Link>
						</DropdownMenuItem>
						<DropdownMenuItem>
							<Link className="block w-full" href="/auth">
								<span className="text-lg">Выйти</span>
							</Link>
						</DropdownMenuItem>
					</DropdownMenuGroup>
				</DropdownMenuContent>
			)}
			{!user && (
				<DropdownMenuContent align="end" className="p-4 rounded-3xl">
					<DropdownMenuGroup className="space-y-2">
						<DropdownMenuItem>
							<Link className="block w-full" href="/auth">
								<span className="text-lg">Войти</span>
							</Link>
						</DropdownMenuItem>

					</DropdownMenuGroup>
				</DropdownMenuContent>
			)}
		</DropdownMenuOverlay>
	);
};

export default ProfileDropdown;
