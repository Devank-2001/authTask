import { useForm } from 'react-hook-form'
import { apiInstance } from '../Instances/Api.instance'
import { useNavigate } from 'react-router-dom'

const Login = ({ setToggle }) => {
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm()

const onSubmit = async (data) => {
    console.log("Form data:", data)  // ← yeh add kar
    try {
      const res = await apiInstance.post('/login', data)
      console.log("Response:", res.data)  // ← yeh bhi
      if (res.data.user) {
        localStorage.setItem('user', JSON.stringify(res.data.user))
        navigate('/profile')
      }
    } catch (err) {
      console.error("Error:", err)  // ← yeh bhi
      alert(err.response?.data?.message || 'Login failed')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-gray-800">Welcome Back</h2>
        <p className="text-center text-gray-500">Please enter your details</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">Email</label>
            <input
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email' }
              })}
              type="email"
              placeholder="you@example.com"
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition ${errors.email ? 'border-red-500' : 'border-gray-300 focus:ring-blue-500'}`}
            />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">Password</label>
            <input
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 6, message: 'Min 6 characters' }
              })}
              type="password"
              placeholder="••••••••"
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition ${errors.password ? 'border-red-500' : 'border-gray-300 focus:ring-blue-500'}`}
            />
            {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
          </div>

          <button type="submit" className="w-full py-3 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition">
            Sign In
          </button>
        </form>

        <p className="text-sm text-center text-gray-600">
          Don't have an account?{' '}
          <span onClick={() => setToggle(p => !p)} className="text-blue-600 font-medium hover:underline cursor-pointer">
            Sign up
          </span>
        </p>
      </div>
    </div>
  )
}

export default Login