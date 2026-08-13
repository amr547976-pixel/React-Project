import { useRouteError, NavLink } from 'react-router-dom'

const Error = () => {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light">
      <h1 className="text-danger fw-bold display-1">ERROR</h1>
      <NavLink to="/home" replace className="btn btn-primary mt-4">Go Back Home</NavLink>
    </div>
  )
}

export default Error