import { useNavigate } from 'react-router-dom'
import { apiInstance } from '../Instances/Api.instance'

const HomePage = () => {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user'))

  const handleLogout = async () => {
    await apiInstance.post('/logout')
    localStorage.removeItem('user')
    navigate('/')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center space-y-4">
        <h1 className="text-3xl font-bold text-gray-800">Welcome, {user?.name}!</h1>
        <p className="text-gray-500">{user?.email}</p>
        <button
          onClick={handleLogout}
          className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </div>
  )
}

export default HomePage