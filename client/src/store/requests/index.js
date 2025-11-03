/*
    This is our http api, which we use to send requests to
    our back-end API. Note we`re using the Axios library
    for doing this, which is an easy to use AJAX-based
    library. We could (and maybe should) use Fetch, which
    is a native (to browsers) standard, but Axios is easier
    to use when sending JSON back and forth and it`s a Promise-
    based API which helps a lot with asynchronous communication.
    
    @author McKilla Gorilla
*/

// import axios from 'axios'
// axios.defaults.withCredentials = true;
// const api = axios.create({
//     baseURL: 'http://localhost:4000/store',
// })

const baseURL = 'http://localhost:4000/store';
async function api(endpoint, options={}) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        credentials: 'include',
        headers: {'Content-Type' : 'application/json'},
        ...options
    });

    // mimicing Axios response structure: { status, data } to make sure it works seamlessly???
    if (!response.ok) {
        throw new Error(`HTTP error status code: ${response.status}`);
    }

    // try and parse the received data, then
    let data;
    try {
        const text = await response.text();
        data = text ? JSON.parse(text) : {};
    } catch (error) {
        data = { errorMessage: response.statusText || 'An error occurred' }; 
    }

    return {
        status: response.status,
        data: data
    };
}

// THESE ARE ALL THE REQUESTS WE`LL BE MAKING, ALL REQUESTS HAVE A
// REQUEST METHOD (like get) AND PATH (like /top5list). SOME ALSO
// REQUIRE AN id SO THAT THE SERVER KNOWS ON WHICH LIST TO DO ITS
// WORK, AND SOME REQUIRE DATA, WHICH WE WE WILL FORMAT HERE, FOR WHEN
// WE NEED TO PUT THINGS INTO THE DATABASE OR IF WE HAVE SOME
// CUSTOM FILTERS FOR QUERIES
// export const createPlaylist = (newListName, newSongs, userEmail) => {
//     return api.post(`/playlist/`, {
//         // SPECIFY THE PAYLOAD
//         name: newListName,
//         songs: newSongs,
//         ownerEmail: userEmail
//     })
// }

async function createPlaylist(newListName, newSongs, userEmail) {
    try {
        return await api(`/playlist/`, {
            method: 'POST',
            body: JSON.stringify({
                newListName: newListName,
                newSongs: newSongs,
                userEmail: userEmail
            })
        })
    } catch (error) {
        console.error('Error creating playlist:', error);
        throw error;
    }

}

// export const deletePlaylistById = (id) => api.delete(`/playlist/${id}`)

async function deletePlaylistById(id) {
    try {
        return await api(`/playlist/${id}`, {
            method: 'DELETE'
        })
    } catch (error) {
        console.error('Error deleting playlist by Id:', error);
        throw error;
    }
}

// export const getPlaylistById = (id) => api.get(`/playlist/${id}`)

async function getPlaylistById(id) {
    try {
        return await api(`/playlist/${id}`, {
            method: 'GET'
        });
    } catch (error) {
        console.error('Error getting playlist by Id:', error);
        throw error;
    }
}

// export const getPlaylistPairs = () => api.get(`/playlistpairs/`)

async function getPlaylistPairs() {
    try {
        return await api(`/playlistpairs/`, {
            method: 'GET'
        });
    } catch (error) {
        console.error('Error getting playlist pairs: ', error);
        throw error;
    }
}

// export const updatePlaylistById = (id, playlist) => {
//     return api.put(`/playlist/${id}`, {
//         // SPECIFY THE PAYLOAD
//         playlist : playlist
//     })
// }

async function updatePlaylistById(id, playlist) {
    try {
        return await api(`/playlist/${id}`, {
            method: 'PUT',
            body: JSON.stringify({
                playlist: playlist
            })
        })
    } catch (error) {
        console.error("Error updating playlist by Id: ", error);
        throw error;
    }
}


const apis = {
    createPlaylist,
    deletePlaylistById,
    getPlaylistById,
    getPlaylistPairs,
    updatePlaylistById
}

export default apis
