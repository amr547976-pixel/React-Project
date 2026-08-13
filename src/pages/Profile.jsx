const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user"))

  if (!user) return <h2 className="text-center mt-5">Please login first</h2>

  return (
    <div className="container mt-5 text-center">
      <div className="card shadow p-5 mx-auto" style={{ maxWidth: "500px" }}>
        <img src={user.image} alt="User Profile" className="rounded-circle mx-auto mb-4 object-fit-cover shadow" style={{ width: "180px", height: "180px", objectPosition: "top" }} />
        <h2 className="text-primary fw-bold mb-1">{user.firstName} {user.lastName}</h2>
        <p className="fs-5 text-muted mb-2">{user.email}</p>
        <p className="fs-6 fw-bold text-secondary mb-1">Position: GK</p>
        <p className="fs-6 fw-bold text-secondary">Age: 22 Years</p>
      </div>
    </div>
  )
}

export default Profile