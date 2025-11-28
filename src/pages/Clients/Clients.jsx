import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../Clients/Clients.module.scss";

function Clients() {
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchClients = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                console.error("Токен не найден");
                navigate("/main");
                return;
            }       

            try {
                const response = await fetch("https://ai-hackathon-2025-api.onrender.com/v1/clients", {
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                });

                if (!response.ok) {
                    const errText = await response.text();
                    console.error("Ошибка сервера:", response.status, errText);
                    return;
                }

                const data = await response.json();
                setClients(data);
            } catch (error) {
                console.error("Ошибка загрузки клиентов", error);
            } finally {
                setLoading(false);
            }
        };

        fetchClients();
    }, []);

    if (loading) return <p>Загрузка...</p>;

    return (
        <div>
            <h2>Клиенты</h2>
            <ul className={styles.list}>
                {clients.map(client => (
                    <li key={client.cst_dim_id} className={styles.item}>
                        <img
                            src={
                                client.gender?.toLowerCase() === "женщина"
                                ? "avatar-female.jpg"
                                : client.gender?.toLowerCase() === "мужчина"
                                ? "avatar-male.jpg"
                                : "avatar-neutral.jpg"
                            }
                            alt="avatar"
                            className={styles.image}
                        />

                        <div className={styles.info}>
                            <Link to={`/clients/${client.cst_dim_id}`} className={styles.name}>
                                {client.last_name} {client.first_name}
                            </Link>

                            <p className={styles.genderText}>
                                Пол: {client.gender}
                            </p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Clients;
