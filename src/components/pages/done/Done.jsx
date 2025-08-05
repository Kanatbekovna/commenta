import React from 'react'
import { useSelector } from 'react-redux'
import './Done.scss'
import { canseldone, point } from '../../../toolkit/toDoSlice'
import { useDispatch } from 'react-redux'
const Done = () => {
	const { done } = useSelector((s) => s.addTodo)
	const dispatch = useDispatch()
	console.log(done)
	function toCansel(id) {
		dispatch(canseldone(id))
	}
	const addPoint = (id) => {
		dispatch(point(id))
	}
	return (
		<div id='done'>
			<div className='container'>
				<div className='done'>
					<h1>DONE</h1>
					<div className='cards'>
						{done.map((el) => (
							<div className='card' key={el.id}>
								<h4>{el.name}</h4>
								<p>{el.comment}</p>
								<h2> {el.points || 0}⭐</h2>
								<div className='btns'>
									<button onClick={() => addPoint(el.id)}>+1 </button>
									<button onClick={() => toCansel(el.id)}>Delete</button>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	)
}

export default Done
