export async function getUsers() {
    const response = await fetch('https://jsonplaceholder.typicode.com/users')
    const data = await response.json()
    return data
}
export async function getUserById(id) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    const data = await response.json()
    return data
}
export async function getPhotos(page = 1, limit = 12) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/photos?_page=${page}&_limit=${limit}`)
    const data = await response.json()
    return data
}   
export async function getPhotoById(id) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/photos/${id}`)
    const data = await response.json()
    return data
}