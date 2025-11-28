import React from "react";
import main from "../Main/Main.module.scss";
import { useNavigate } from "react-router-dom";

const Main = () => {

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/auth");
    };

    return (
        <section className={main.wrapper}>
            <div className={main.card}>
                <h1 className={main.title}>Anti-Fraud Dashboard</h1>

                <p className={main.subtitle}>
                    Отслеживайте подозрительные действия, анализируйте транзакции и обеспечивайте безопасность вашей системы.
                </p>

                <div className={main.buttons}>
                    <button 
                        className={main.btnPrimary}
                        onClick={() => navigate("/transactions")}
                    >
                        Проверка транзакции
                    </button>

                    <button 
                        className={main.btnSecondary}
                        onClick={() => navigate("/users")}
                    >
                        Профиль сотрудника
                    </button>

                    <button 
                        className={main.btnSecondary}
                        onClick={() => navigate("/clients")}
                    >
                        Клиенты
                    </button>

                     <button 
                    onClick={handleLogout} 
                    className={main.btnLogout}
                >
                    Выйти
                </button>
                </div>
            </div>

            <div>
                <div className={main.chartWrapper}>
                    <iframe 
                        src="/figTransactions.html" 
                        title="Transition Chart" 
                        className={main.chartFrame}
                    ></iframe>
                </div>
            </div>
        </section>
    );
};

export default Main;
