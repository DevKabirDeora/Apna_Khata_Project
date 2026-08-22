import { useState } from 'react'
import Auth from './Auth'
import Dashboard from './Dashboard'
import Footer from './Footer'
import Navbar from './Navbar'
import './App.css'

function App() {
	const [activePage, setActivePage] = useState('Overview')
	const [showAuth, setShowAuth] = useState(false)

	return <div className="app"><Navbar activePage={activePage} onPageChange={setActivePage} onAuthClick={() => setShowAuth(true)} /><Dashboard activePage={activePage} /><Footer />{showAuth && <div className="auth-overlay"><Auth onLogin={() => setShowAuth(false)} /></div>}</div>
}

export default App
