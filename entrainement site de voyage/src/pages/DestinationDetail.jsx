import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getDestinationById, addComment } from "../services/destination.service";

export default function DestinationDetail() {

    const { id } = useParams(); // récupère l'id depuis l'URL donc lit l'ID présent dans l'URL
    const [destination, setDestination] = useState(null);
    const [message, setMessage] = useState(""); // message de retour après envoi

    useEffect(() => {
        async function fetchDestination() {
            const data = await getDestinationById(id);
            setDestination(data);
        }
        fetchDestination();
    }, [id]);

    // Fonction callback pour le formulaire
    const handleSubmit = async (e) => {
        e.preventDefault(); // empêche le rechargement de la page
        const formData = new FormData(e.target); // récupère les données du formulaire
        const commentData = {
            author: formData.get("author"),
            message: formData.get("message"),
        };

        try {
            await addComment(id, commentData); // envoie via Axios
            setMessage("Commentaire envoyé !"); // message de confirmation
            e.target.reset(); // vide le formulaire après envoi
        } catch (error) {
            console.error(error);
            setMessage("Erreur lors de l'envoi du commentaire");
        }
    };

    if (!destination) {
        return <p>Chargement...</p>;
    }

    return (
        <main>
            <h2>{destination.name}</h2>
            <p>{destination.shortDescription}</p>
            <p><strong>Pays :</strong> {destination.country}</p>

            <img
                src={destination.imageUrl}
                alt={destination.name}
                width="400"
            />

            <h3>Ajouter un commentaire</h3>
            <form onSubmit={handleSubmit}>
                <label>
                    Nom :
                    <input type="text" name="author" required />
                </label>
                <br />
                <label>
                    Message :
                    <textarea name="message" required></textarea>
                </label>
                <br />
                <button type="submit">Envoyer</button>
            </form>

            {message && <p>{message}</p>}

        </main>
    );
}