import {useEffect, useState} from 'react'
import {getPhotos} from '../services/api'
import {Link} from 'react-router-dom'


function Photos() {
    const [photos, setPhotos] = useState([])
    const [page, setPage] = useState(1)

    useEffect(() => {
        async function cargarDatos() {
            const data = await getPhotos(page,12)
            console.log("Página actual:", page, "Datos recibidos:", data);
            setPhotos(data)
        }
        cargarDatos()
    }, [page]);

    return (
        <div>
            <h1 className="text-3xl font-bold text-blue-700 mb-4">Fotos</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                
                {photos.map(photo => (
                    <Link to={`/photos/${photo.id}`} className="block no-underline text-inherit">
                    <div key={photo.id} className="bg-slate-200 shadow-sm hover:shadow-md transition-shadow rounded-lg p-5 border-t-4 border-indigo-500">
                        <img 
                        src={photo.thumbnailUrl} 
                        alt={photo.title} className="w-full rounded mb-2" 
                        onError={(e) => {
                             e.target.src = "https://placehold.co/100x100?text=Foto"; }}
                       />
                       <p className="text-sm text-slate-700 line-clamp-2">{photo.title}</p>
                    </div>
                    </Link>
                ))}
                
            </div>
        <div className="flex justify-between mt-4">
            <button 
                className="bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors"
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
            >
                Anterior
            </button>
            <span className="text-gray-700 font-semibold">
                Página {page}
            </span>
            <button 
                className="bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors"
                onClick={() => setPage(page + 1)}
            >
                Siguiente
            </button>
        </div>      
    </div>
    )
}
export default Photos