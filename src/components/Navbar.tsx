import { Link } from 'react-router-dom'

export default function LinkTree() {
  return (
    <nav className="navbar">
        <div className="navbar-brand flex justify-center bg-gray-100 space-x-6">
          <img src="/study-icon-19.png" alt="logo"  className='mt-1 w-12 h-12 rounded-full object-cover p-1 border-2'/>
            <Link to="/" className="nav-link bg-gray-100 p-4 rounded-md">Home</Link>
            <Link to="/widgets" className='bg-gray-100 p-4 rounded-md' >Widgets</Link>
            <Link to="/github" className="nav-link bg-gray-100 p-4 rounded-md">Github</Link>
        </div>
    </nav>
  )
}

// to-do when at page, turn tab darker, with react probably
// pull ribbon a little to the left