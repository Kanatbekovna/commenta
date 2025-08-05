import { Route, Routes } from 'react-router-dom'
import './App.scss'
import Done from './components/pages/done/Done'
import Home from './components/pages/home/Home'

function App() {
	const routes = [{ id: 1, path: '/done', element: <Done /> },
    { id: 2, path: '/', element: <Home /> },
  ]
	return (
		<>
			<Routes>
				{routes.map((el) => (
					<Route path={el.path} element={el.element} key={el.id} />
				))}
			</Routes>
		</>
	)
}

export default App
