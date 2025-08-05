import { createSlice } from '@reduxjs/toolkit'

const initialState = {
	product: JSON.parse(localStorage.getItem('product')) || [],
	done: JSON.parse(localStorage.getItem('done')) || [],
}

export const ProductSlice = createSlice({
	name: 'PRODUCT_ADD',
	initialState,
	reducers: {
		addProduct(state, action) {
			const res = [...state.product, action.payload]
			state.product = res
			localStorage.setItem('product', JSON.stringify(res))
		},
		productDone(state, action) {
			const newItem = {
				...action.payload,
				points: 1,
			}
			const res = [...state.done, newItem]
			state.done = res
			localStorage.setItem('done', JSON.stringify(res))
		},
		canselhome(state, action) {
			const res = state.product.filter((el) => el.id !== action.payload)
			state.product = res
			localStorage.setItem('product', JSON.stringify(res))
		},
		canseldone(state, action) {
			const res = state.done.filter((el) => el.id !== action.payload)
			state.done = res
			localStorage.setItem('done', JSON.stringify(res))
		},
		point(state, action) {
			const updated = state.done.map((el) =>
				el.id === action.payload ? { ...el, points: (el.points || 0) + 1 } : el
			)
			state.done = updated
			localStorage.setItem('done', JSON.stringify(updated))
		},
	},
})

export const { addProduct, productDone, canselhome, canseldone, point } =
	ProductSlice.actions

export default ProductSlice.reducer
