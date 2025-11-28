import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Users.module.scss";

function Users() {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch("https://ai-hackathon-2025-api.onrender.com/v1/profile", {
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                });
                const data = await response.json();
                setUser(data);
            } catch (error) {
                console.error("Ошибка загрузки профиля", error);
            }
        };

        fetchUser();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/main");
    };

    if (!user) return <p>Загрузка...</p>;

    return (
        <div className={styles.container}>
            <img 
                src="/avatar-female.jpg" 
                alt="User Avatar" 
                className={styles.avatar} 
            />

            <h2 className={styles.title}>User Profile</h2>

            <div className={styles.info}>
                <p>Фамилия: {user.last_name}</p>
                <p>Имя: {user.first_name}</p>
                <p>Почта: {user.email}</p>
            </div>

            <button className={styles.logoutBtn} onClick={handleLogout}>
                Выйти
            </button>
        </div>
    );
}

export default Users;
