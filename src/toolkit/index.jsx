import { configureStore } from '@reduxjs/toolkit'
import ProductSlice from './toDoSlice'

export const store = configureStore({
	reducer: {
		addTodo: ProductSlice,
	},
})
