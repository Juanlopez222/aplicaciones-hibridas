import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-4xl font-bold text-slate-800 mb-3">taller de enrutamiento dinámico y estático</h1>
      <p className="text-slate-700 m-9max-w-md">
        En este taller, exploraremos el enrutamiento dinámico y estático en aplicaciones web. Aprenderemos cómo crear rutas que 
        respondan a diferentes parámetros y cómo manejar la navegación entre páginas de manera eficiente.
      </p>
      <div className="flex gap-4">
        <Link to="/users" className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors">
          Ver Usuarios
        </Link>
        <Link to="/photos" className="bg-white border border-indigo-500 text-indigo-600 px-6 py-3 rounded-lg hover:bg-indigo-50 transition-colors">
          Ver Fotos
        </Link>
      </div>
    </div>
  )
}

export default Home