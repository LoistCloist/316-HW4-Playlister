/*
    This is our http api for all things auth, which we use to 
    send authorization requests to our back-end API. Note we`re 
    using the Axios library for doing this, which is an easy to 
    use AJAX-based library. We could (and maybe should) use Fetch, 
    which is a native (to browsers) standard, but Axios is easier
    to use when sending JSON back and forth and it`s a Promise-
    based API which helps a lot with asynchronous communication.
    
    @author McKilla Gorilla
*/

// import axios from 'axios'
// axios.defaults.withCredentials = true;
// const api = axios.create({
//     baseURL: 'http://localhost:4000/auth',
// })

const BASE_URL = 'http://localhost:4000/auth';

// i want to create a function that handles general api requests so that i won't have to repeat myself.
// sends the request out and returns the response as json.
async function api(endpoint, options = {}) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        credentials: 'include', //replaces axios.defaults.withCredentials = true;
        headers: { 'Content-Type': 'application/json' },
        ...options,
    });
    // Pase json so that it can be used like axios.
    let data;
    try {
        const text = await response.text();
        data = text ? JSON.parse(text) : {};
    } catch (e) {
        // If response is not valid JSON, use status text
        data = { errorMessage: response.statusText || 'An error occurred' };
    }
    
    // Mimic Axios response structure: { status, data }
    if (!response.ok) {
        throw new Error(`HTTP error status code: ${response.status}`);
    }
    
    return {
        status: response.status,
        data: data
    };
}

// THESE ARE ALL THE REQUESTS WE`LL BE MAKING, ALL REQUESTS HAVE A
// REQUEST METHOD (like get) AND PATH (like /register). SOME ALSO
// REQUIRE AN id SO THAT THE SERVER KNOWS ON WHICH LIST TO DO ITS
// WORK, AND SOME REQUIRE DATA, WHICH WE WE WILL FORMAT HERE, FOR WHEN
// WE NEED TO PUT THINGS INTO THE DATABASE OR IF WE HAVE SOME
// CUSTOM FILTERS FOR QUERIES

// export const getLoggedIn = () => api.get(`/loggedIn/`);

async function getLoggedIn() {
    try {
        return await api(`/loggedIn/`, {
            method: 'GET'
        });
    } catch (error) {
        console.error('Error fetching logged in user:', error);
        throw error;
    }
}

// export const loginUser = (email, password) => {
//     return api.post(`/login/`, {
//         email : email,
//         password : password
//     })
// }

async function loginUser(email, password) {
    try {
        return await api(`/login/`, {
            method: 'POST',
            body: JSON.stringify({
                email : email,
                password : password
            })
        })
    } catch (error) {
        console.error('Error logging in:', error);
        throw error;
    }
}

// export const logoutUser = () => api.get(`/logout/`)

async function logoutUser() {
    try {
        return await api(`/logout/`, {
            method: 'GET'
        });
    } catch (error) {
        console.error('Error logging out:', error);
        throw error;
    }
}
// export const registerUser = (firstName, lastName, email, password, passwordVerify) => {
//     return api.post(`/register/`, {
//         firstName : firstName,
//         lastName : lastName,
//         email : email,
//         password : password,
//         passwordVerify : passwordVerify
//     })
// }

async function registerUser(firstName, lastName, email, password, passwordVerify) {
    try {
        return await api(`/register/`, {
            method: 'POST',
            body : JSON.stringify({
                firstName : firstName,
                lastName : lastName,
                email : email,
                password : password,
                passwordVerify : passwordVerify
            })
        })
    }
    catch (error) {
        console.error('Error registering user:', error);
        throw error;
    }
}

const apis = {
    getLoggedIn,
    registerUser,
    loginUser,
    logoutUser
}

export default apis
