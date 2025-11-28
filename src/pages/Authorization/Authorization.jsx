// import React from "react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import authorization from '../Authorization/Authorization.module.scss'

function Authorization() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            console.log(JSON.stringify())
            const response = await fetch(
                "https://ai-hackathon-2025-api.onrender.com/v1/auth",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email: email,
                        password: password,
                    }),
                }
            );

            if (!response.ok) {
                alert("Ошибка авторизации");
                return;
            }

            const data = await response.json();
            localStorage.setItem("token", data.access_token);

            navigate("/main");

        } catch (error) {
            console.error(error);
            alert("Ошибки сети");
        }

        console.log("Email", email);
        console.log(["Пароль", password]);
    };

    return (
        <section className={authorization.wrapper}>
            <form className={authorization.form} onSubmit={handleSubmit}>
                <h2 className={authorization.title}>Авторизация</h2>

                <label className={authorization.label}>
                    Email
                    <input
                        className={authorization.input}
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder='Введите email'
                        required
                        autoComplete="username"
                    />
                </label>

                <label className={authorization.label}>
                    Пароль
                    <input
                        className={authorization.input}
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder='Введите пароль'
                        required
                        autoComplete="current-password"
                    />
                </label>

                <button className={authorization.button} type='submit'>
                    Войти
                </button>
            </form>
        </section>
    )
}

export default Authorization;

