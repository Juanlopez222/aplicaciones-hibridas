import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getUserById } from '../services/api'

function UserDetail() {
    const { id } = useParams()
    const [user, setUser] = useState(null)

    useEffect(() => {
        async function cargarDatos() {
            const userData = await getUserById(id)
            setUser(userData)
        }
        cargarDatos()
    }, [id])

    if (!user) {
        return <p>Cargando...</p>
    }

    return (
        <div>  <h1 className="text-3xl font-bold text-blue-700 mb-4">Detalles de los usuarios</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

                <div key={user.id} className="bg-slate-100 shadow-sm hover:shadow-md transition-shadow rounded-lg p-5 border-t-4 border-indigo-500">
                    <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-xl mb-3 overflow-hidden">
                        {user.name.charAt(0)}
                    </div>
                    <p>{user.name}</p>
                    <p>{user.phone}</p>
                    <p>{user.address.city}</p>
                    <p>{user.website}</p>
                    <p>{user.company.name}</p>
                    <p>{user.company.catchPhrase}</p>
                    <p>{user.company.bs}</p>
                </div>           
            </div>
        </div>
    )
}

export default UserDetail
