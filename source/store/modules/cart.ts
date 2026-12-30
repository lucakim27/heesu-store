import type { Module } from 'vuex';
import type { RootState } from '@/types/store';
import type { CartItem, CartState } from '@/types/cart';

export const cartModule: Module<CartState, RootState> = {
	namespaced : true,

	state : (): CartState => (
		{ items : [] }
	),

	getters : {
		quantityOf(state: CartState) {
			function findQuantity(id: string): number {
				const item = state.items.find((item) => item.id === id);

				if (item) {
					return item.quantity;
				}

				return 0;
			};

			return findQuantity;
		},
		totalQuantity(state: CartState): number {
			return state.items.reduce((total, item) => total + item.quantity, 0);
		}
	},

	mutations : {
		ADD_ITEM(state: CartState, newItem: CartItem) {
			const existing = state.items.find((item) => item.id === newItem.id);
			if (existing) {
				existing.quantity += newItem.quantity;
			} else {
				state.items.push({ ...newItem });
			}
		}
	},

	actions : {

	}
};
