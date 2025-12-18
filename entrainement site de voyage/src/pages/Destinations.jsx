import { useEffect, useState } from "react"; //Utilisation de ces hooks pour stocker les données et contrôler le re-render
import { getAllDestinations } from "../services/destination.service"; //Lien avec axios, on utiliser le getAllDestinations
import { Link } from "react-router-dom"; //Attention ne pas oublier de construire la route dynamique pour accéder à une destination via l'id!


export default function Destinations() {

    const [destinations, setDestinations] = useState([]);

    useEffect(() => {
        async function fetchDestinations() {
            const data = await getAllDestinations();
            console.log("DATA API :", data);
            setDestinations(data);
        }
        fetchDestinations();
    }, []);

    return (
        <main>
            <h2>Destinations</h2>
            <ul>
                {destinations.map(d => (
                    <li key={d.id}>
                        <Link to={`/destination/${d.id}`}>
                            <h3>{d.name}</h3>
                        </Link>
                        <p>{d.shortDescription}</p>
                        <p>{d.country}</p>
                    </li>
                ))}
            </ul>

        </main>
    );
}