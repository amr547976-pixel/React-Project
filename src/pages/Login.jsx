import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"

const Login = () => {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    if (username === "amr khaled" && password === "01277046627") {
      localStorage.setItem("token", "custom-token-123")
      localStorage.setItem("user", JSON.stringify({ 
        firstName: "Amr", 
        lastName: "Khaled", 
        email: "amr547976@gmail.com", 
        gender: "male",
        image: "/WhatsApp Image 2026-08-13 at 03.40.29.jpeg" 
      }))
      toast.success("Login Successful!")
      navigate("/home")
    } else {
      toast.error("Invalid username or password")
    }
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card p-4 shadow">
            <h2 className="text-center mb-4">Login</h2>
            <form onSubmit={handleLogin}>
              <div className="mb-3">
                <label className="form-label">Username</label>
                <input type="text" className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <button type="submit" className="btn btn-primary w-100">Login</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login