import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer
} from "recharts";

import styles from "./ClientInfo.module.scss";

function ClientInfo() {

    const { id } = useParams();
    const [client, setClient] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchClient = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await fetch(
                    `https://ai-hackathon-2025-api.onrender.com/v1/clients/${id}`,
                    {
                        headers: { "Authorization": `Bearer ${token}` }
                    }
                );

                const data = await response.json();
                setClient(data);
            } catch (error) {
                console.error("Ошибка загрузки клиента", error);
            } finally {
                setLoading(false);
            }
        };

        fetchClient();
    }, [id]);

    if (loading) return <p>Загрузка...</p>;
    if (!client) return <p>Клиент не найден</p>;

    // 🔵 Нормальные транзакции (target = 0)
    const normalTransactions = client.transactions
        ?.filter(t => t.target === 0)
        .map(t => ({
            date: t.transdatetime?.slice(0, 10),
            amount: t.amount
        })) || [];

    const suspiciousTransactions = client.transactions
        ?.filter(t => t.target === 1)
        .map(t => ({
            date: t.transdatetime?.slice(0, 10),
            amount: t.amount
        })) || [];

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>
                {client.last_name} {client.first_name}
            </h2>

            <div className={styles.infoBlock}>
                <p><strong>ID:</strong> {client.cst_dim_id}</p>
                <p><strong>Пол:</strong> {client.gender}</p>
            </div>

            <h3 className={styles.chartTitle}>График транзакций</h3>

            <div className={styles.chartWrapper}>
                <ResponsiveContainer>
                    <LineChart>

                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />

                        <Line
                            type="monotone"
                            data={normalTransactions}
                            dataKey="amount"
                            stroke="#3A7AFE"
                            strokeWidth={2}
                            dot={{ r: 5 }}
                        />

                        <Line
                            type="monotone"
                            data={suspiciousTransactions}
                            dataKey="amount"
                            stroke="#FF4747"
                            strokeWidth={2}
                            dot={{ r: 6 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export default ClientInfo;
