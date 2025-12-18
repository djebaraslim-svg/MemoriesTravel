import axios from "axios";

const API_URL = "http://localhost:8080/api/destination"; //Lien webAPI -> DB

// Récupérer toutes les destinations
export async function getAllDestinations() {
    const { data } = await axios.get(API_URL);
    return data; // data = tableau des destinations
}

// Récupérer une destination par ID
export async function getDestinationById(id) {
const { data } = await axios.get(`${API_URL}/${id}`);      // $ pour insérer la variable id dans l'URL
    return data;                                           // data = objet destination
}

// Ajouter un commentaire à une destination
// POST sur /api/destination/{id}/comments
export async function addComment(destinationId, comment) {
    const { data } = await axios.post(`${API_URL}/${destinationId}/comments`, comment);
    return data;     // data = réponse de la WebAPI
}


