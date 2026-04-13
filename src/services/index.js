import { api } from "../api"

export const getProducts = async ()=>{
    const res = await api.get("/products")
    return res.data.products
}

export const getUsers = async () => {
    const res = await api.get("/users")
    return res.data.users
}

export const getPosts = async () => {
    const res = await api.get("/posts")
    return res.data.posts
}