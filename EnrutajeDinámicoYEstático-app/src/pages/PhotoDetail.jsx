import {useParams} from 'react-router-dom'
import { useEffect, useState } from 'react'
import {getPhotoById} from '../services/api'


function PhotoDetail() {
    const {id} = useParams()
    const [photo, setPhoto] = useState(null)

    useEffect(() => {
        async function cargarDatos() {
            const photoData = await getPhotoById(id)
            setPhoto(photoData)
        }   
        cargarDatos()
    }, [id])

    if (!photo) {
        return <p>Cargando...</p>
    }       

    return (
        <div>
            <h1 className="text-3xl font-bold text-blue-700 mb-4">Detalles de las Fotos</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            
                    <div  className="bg-slate-200 shadow-sm hover:shadow-md transition-shadow rounded-lg p-5 border-t-4 border-indigo-500">
                        <img 
                        src={photo.thumbnailUrl} 
                        alt={photo.title} className="w-full rounded mb-2" 
                        onError={(e) => {
                             e.target.src = "https://placehold.co/100x100?text=Foto"; }}
                       />
                       <p className="text-sm text-slate-700 line-clamp-2">{photo.title}</p>
                    </div>

            </div>
        </div>
    )
}

export default PhotoDetail  