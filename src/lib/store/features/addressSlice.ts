// src/lib/store/slices/addressSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Address = {
	name: string;
	street_name: string;
	latitude: number;
	longitude: number;
};

interface AddressState {
	addresses: Address[];
}

const initialState: AddressState = {
	addresses: typeof window !== "undefined" && localStorage.getItem("addresses")
		? JSON.parse(localStorage.getItem("addresses") || "[]")
		: [],
};

const addressSlice = createSlice({
	name: "address",
	initialState,
	reducers: {
		addAddress: (state, action: PayloadAction<Address>) => {
			state.addresses.push(action.payload);
			if (typeof window !== "undefined") {
				localStorage.setItem("addresses", JSON.stringify(state.addresses));
			}
		},
		clearAddresses: (state) => {
			state.addresses = [];
			if (typeof window !== "undefined") {
				localStorage.removeItem("addresses");
			}
		},
	},
});

export const { addAddress, clearAddresses } = addressSlice.actions;
export default addressSlice.reducer;
