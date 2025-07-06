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
	institutionId: number | null
}

const initialState: CartState = {
	items: [],
	institutionId: 0,
};

const cartSlice = createSlice({
	name: 'cart',
	initialState,
	reducers: {
		incrementQuantity: (state, action: PayloadAction<CartItem & { institutionId: number }>) => {
			const { institutionId, ...itemPayload } = action.payload;

			// If institution changed, clear the cart
			if (state.institutionId !== 0 && state.institutionId !== institutionId) {
				state.items = [];
			}

			state.institutionId = institutionId;

			const item = state.items.find(
				(i) =>
					i.id === itemPayload.id &&
					JSON.stringify(i.options) === JSON.stringify(itemPayload.options || [])
			);

			if (item) {
				item.quantity += 1;
			} else {
				state.items.push({
					...itemPayload,
					quantity: 1,
					options: itemPayload.options || [],
				});
			}
		},

		decrementQuantity: (
			state,
			action: PayloadAction<{ id: number; options: number[] }>
		) => {
			const itemIndex = state.items.findIndex(
				(i) =>
					i.id === action.payload.id &&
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
			state.institutionId = 0;
		},
	},
});

export const { incrementQuantity, decrementQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
