import { useForm } from 'react-hook-form'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

type LoginForm = { email: string; password: string }

export default function Login() {
  const { register, handleSubmit } = useForm<LoginForm>()
  const navigate = useNavigate()

  const onSubmit = async (data: LoginForm) => {
    const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5100'
    const res = await axios.post(`${baseUrl}/api/auth/login`, data)
    localStorage.setItem('token', res.data.token)
    navigate('/employees')
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'grid', gap: 8, maxWidth: 360, margin: '40px auto' }}>
      <h2>Login</h2>
      <input placeholder="Email" type="email" {...register('email', { required: true })} />
      <input placeholder="Password" type="password" {...register('password', { required: true })} />
      <button type="submit">Sign in</button>
    </form>
  )
}
