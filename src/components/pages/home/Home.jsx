import axios from 'axios'
import { useDispatch } from 'react-redux'
import {
	addProduct,
	canselhome,
	productDone,
} from '../../../toolkit/toDoSlice'
import { useSelector } from 'react-redux'
import './Home.scss'
import { Link } from 'react-router-dom'
const Home = () => {
	const dispatch = useDispatch()
	const { product } = useSelector((s) => s.addTodo)
	console.log(product)

	const GetApi = async () => {
		const res = await axios.post(
			'https://68916c9b447ff4f11fbc8524.mockapi.io/todo/Commenta'
		)
		dispatch(addProduct(res.data))
	}
	function toDone(item) {
		dispatch(productDone(item))
	}
	function toCansel(id) {
		dispatch(canselhome(id))
	}

	return (
		<div id='home'>
			<div className='container'>
				<div className='home'>
					<button onClick={GetApi}>Get</button>
					<Link to={'/done'}>
						<button>Done</button>
					</Link>
					<div className='cards'>
						{product.map((el) => (
							<div className='card' key={el.id}>
								<h4>{el.name}</h4>
								<p>{el.comment}</p>
								<div className='btns'>
									<button onClick={() => toDone(el)}>Done</button>
									<button onClick={() => toCansel(el.id)}>Cancel</button>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	)
}

export default Home
