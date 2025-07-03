// src/store/cartSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type CartItem = {
	id: number;
	name: string;
	image: string;
	price: number;
	quantity: number;
};

interface CartState {
	items: CartItem[];
}

const initialState: CartState = { items: [] };

const cartSlice = createSlice({
	name: 'cart',
	initialState,
	reducers: {
		incrementQuantity: (state, action: PayloadAction<Omit<CartItem, 'quantity'>>) => {
			const item = state.items.find((i) => i.id === action.payload.id);
			if (item) {
				item.quantity += 1;
			} else {
				state.items.push({ ...action.payload, quantity: 1 });
			}
		},
		decrementQuantity: (state, action: PayloadAction<number>) => {
			const item = state.items.find((i) => i.id === action.payload);
			if (item && item.quantity > 1) item.quantity -= 1;
			else state.items = state.items.filter((i) => i.id !== action.payload);
		},
		clearCart: (state) => {
			state.items = [];
		},
	},
});

export const { incrementQuantity, decrementQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
