import {
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";
import {
	ArrowRight,
	ChevronDown,
	MapPin,
	MapPinned,
} from "lucide-react";
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";
import {useGetUserAddressesQuery, useUpdateUserAddressMutation} from "@/src/lib/store/slices/UserSlice";
import {MdOutlineLocationOn} from "react-icons/md";
import AddAddressDialog from "@/src/components/address/AddAdressDialog";
import React, {useState} from "react";
import {useSelector} from "react-redux";
import {RootState} from "@/src/lib/store/store";
import {useTranslations} from "next-intl";

const AddressDropDown = ({openLogInDialog}: {openLogInDialog: () => void}) => {
	const t = useTranslations('header')

	const user = useSelector((state: RootState) => state.user);
	const {data: addresses} = useGetUserAddressesQuery()
	const [updateAddress] = useUpdateUserAddressMutation()
	const [open, setOpen] = useState(false);

	const selectedAddress = user?.phone_number ? addresses?.find(item => item.is_current) : null;

	const changeCurrentAddress = (id: number) => {
		const is_current = true
		updateAddress({id, body:{is_current}})
	}

	return (
		<DropdownMenu>
			<DropdownMenuTrigger
				className="dropdown-menu-trigger-green border-none"
			>
				<MapPinned className="shrink-0 w-[30px] h-[30px] max-xl:w-[20px] max-xl:h-[20px]" color="white" />
				<span className="text-white truncate select-none max-xl:hidden">
					{selectedAddress?.name || t('addAddress')}
				</span>
				<ChevronDown color="white" />
			</DropdownMenuTrigger>
			<DropdownMenuContent className="p-2 rounded-3xl ">
				{user?.phone_number ? (
					<DropdownMenuLabel className={'dropdown-menu-label !w-full'} onClick={() => setOpen(true)} >
						<div className="flex gap-2 grow">
							<MapPin color="green" width={30} height={30} />
							<span className="text-xl">{t('addNewAddress')}</span>
						</div>
						<div className="flex gap-2">
							<div className="border-r border-r-gray-500"></div>
							<ArrowRight width={20} height={20} />
						</div>
					</DropdownMenuLabel>
				) : (
					<DropdownMenuLabel className={'dropdown-menu-label'} onClick={openLogInDialog}>
						<span>{t('logIn')}</span>
					</DropdownMenuLabel>
				)}

				{user?.phone_number && (<DropdownMenuSeparator />)}
				{user?.phone_number && addresses?.map((addr, index) => (
					<DropdownMenuItem
						className="flex gap-5 items-center"
						key={index}
						onClick={() => changeCurrentAddress(addr.id)}
					>
						<MdOutlineLocationOn size={20} color={'gray'} />
						<div className="flex flex-col items-start gap-0.5">
							<h5 className="text-lg">{addr?.name}</h5>
							<span className="text-gray-400 text-sm">{addr.street}</span>
						</div>
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
			<AddAddressDialog open={open} close={() => setOpen(false)} />
		</DropdownMenu>
	);
};

export default AddressDropDown;
