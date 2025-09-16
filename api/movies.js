import axios from "axios"
import { API } from "../constant/api"
const apibaseurl = "https://api.themoviedb.org/3"
// endpoints
const trendingmoviesendpoint = `${apibaseurl}/trending/movie/day?api_key=${API}`
const upconingmoviesendpoint = `${apibaseurl}/movie/upcoming?api_key=${API}`
const topratedmoviesendpoint = `${apibaseurl}/movie/top_rated?api_key=${API}`
 const searchmoviesendpoints =`${apibaseurl}/search/movie?api_key=${API}`

export const image500 = path => path ? `https://image.tmdb.org/t/p/w500${path}` : null;
export const image382 = path => path ? `https://image.tmdb.org/t/p/w382${path}` : null;
export const image185 = path => path ? `https://image.tmdb.org/t/p/w185${path}` : null;

// dynamic endpoints

export const moviedetailendpoints = id => `${apibaseurl}/movie/${id}?api_key=${API}`
export const moviecreditsendpoints = id => `${apibaseurl}/movie/${id}/credits?api_key=${API}`
export const moviesimilarendpoints = id => `${apibaseurl}/movie/${id}/similar?api_key=${API}`
export const perondetailsendpoints = id => `${apibaseurl}/person/${id}?api_key=${API}`
export const persondmoviesendpionts = id => `${apibaseurl}/person/${id}/movie_credits?api_key=${API}`

const apiCall = async (endpoint,parmas) => {
    const options ={
        method:'GET',
        url:endpoint,
        params:parmas ? parmas : {}
    }
    try {
        const response = await axios.request(options)
        return response.data
    } catch (error) {
        console.error('error',error)
        return null;
    }
}
export const gettrendingmovies =  () => {
    return apiCall(trendingmoviesendpoint)
}
export const getupcoimingmovies =  () => {
    return apiCall(upconingmoviesendpoint)
}
export const gettopratedmoives =  () => {
    return apiCall(topratedmoviesendpoint)
}
export const getmoviedetail =  (id) => {
    return apiCall(moviedetailendpoints(id))
}
export const getmoviecredits =  (id) => {
    return apiCall(moviecreditsendpoints(id))
}
export const getmoviesimilar =  (id) => {
    return apiCall(moviesimilarendpoints(id))
} 
export const getpersondetails =  (id) => {
    return apiCall(perondetailsendpoints(id))
} 
export const getpersonmovies =  (id) => {
    return apiCall(persondmoviesendpionts(id))
} 
export const getsearchmovies =  (params) => {
    return apiCall(searchmoviesendpoints,params)
} 