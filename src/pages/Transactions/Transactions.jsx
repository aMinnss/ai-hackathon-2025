import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Transactions.module.scss";

function Transactions() {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterTarget, setFilterTarget] = useState("all")
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/main");
    };

    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await fetch("https://ai-hackathon-2025-api.onrender.com/v1/transactions", {
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                });
                const data = await response.json();
                setTransactions(data);
            } catch (error) {
                console.error("Ошибка загрузки транзакций", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTransactions();
    }, []);

    if (loading) return <p className={styles.loading}>Загрузка транзакций...</p>;

    const filteredTransactions = transactions.filter(t => {
        if (filterTarget === "all") return true;
        return t.target === Number(filterTarget);
    });

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2 className={styles.title}>Транзакций</h2>
                <button className={styles.logoutButton} onClick={handleLogout}>Выйти</button>
            </div>
            <div className={styles.filter}>
                <label>Фильтр: </label>
                <select value={filterTarget} onChange={(e) => setFilterTarget(e.target.value)}>
                    <option value="all">Все</option>
                    <option value="1">1</option>
                    <option value="0">0</option>
                </select>
            </div>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>Отправитель</th>
                        <th>Сумма</th>
                        <th>Куад</th>
                        <th>Цель</th>
                        <th>Дата</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredTransactions.map((t, index) => (
                        <tr className={t.target === 1 ? styles.red : styles.blue} key={index}>
                            <td>{t.full_name_of_sender}</td>
                            <td>{t.amount}</td>
                            <td>{t.destination}</td>
                            <td>{t.target}</td>
                            <td>{t.transdatetime}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Transactions;
