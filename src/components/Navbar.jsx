import { Link, NavLink, useNavigate } from "react-router-dom"

const Navbar = () => {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem("user"))

  const handleLogout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("token")
    navigate("/login")
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark py-3">
      <div className="container">
        <Link className="navbar-brand fs-4" to="/home">E-commerce</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 fw-bold gap-3">
            <li className="nav-item">
              <NavLink className={({ isActive }) => isActive ? "nav-link active text-white" : "nav-link text-secondary"} to="/home">Home</NavLink>
            </li>
            {user && (
              <>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => isActive ? "nav-link active text-white" : "nav-link text-secondary"} to="/products">Squad</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => isActive ? "nav-link active text-white" : "nav-link text-secondary"} to="/profile">Profile</NavLink>
                </li>
              </>
            )}
          </ul>
          <div>
            {user ? (
              <button onClick={handleLogout} className="btn btn-danger">Logout</button>
            ) : (
              <Link to="/login" className="btn btn-primary">Login</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar