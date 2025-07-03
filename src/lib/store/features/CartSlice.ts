import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type CartItem = {
	id: number;
	name: string;
	image: string;
	price: number;
	quantity: number;
	options: number[];
};

interface CartState {
	items: CartItem[];
}

const initialState: CartState = { items: [] };

const cartSlice = createSlice({
	name: 'cart',
	initialState,
	reducers: {
		incrementQuantity: (state, action: PayloadAction<CartItem>) => {
			const item = state.items.find(
				(i) => i.id === action.payload.id &&
					JSON.stringify(i.options) === JSON.stringify(action.payload.options || [])
			);
			if (item) {
				item.quantity += 1;
			} else {
				state.items.push({
					...action.payload,
					quantity: 1,
					options: action.payload.options || [],
				});
			}
		},
		decrementQuantity: (state, action: PayloadAction<{ id: number; options: number[] }>) => {
			const itemIndex = state.items.findIndex(
				(i) => i.id === action.payload.id &&
					JSON.stringify(i.options) === JSON.stringify(action.payload.options || [])
			);

			if (itemIndex > -1) {
				if (state.items[itemIndex].quantity > 1) {
					state.items[itemIndex].quantity -= 1;
				} else {
					state.items.splice(itemIndex, 1);
				}
			}
		},
		clearCart: (state) => {
			state.items = [];
		},
	},
});

export const { incrementQuantity, decrementQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
