import { useState } from 'react'
import useNavigationCountdown from '../hooks/useNavigationCountdown'

export default function ContactFormBasic() {
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState('');
    const { startCountdown } = useNavigationCountdown();
    const endpoint = 'https://httpbin.org/post';

    async function onSubmit(e) {
        e.preventDefault();
        setStatus('loading');
        setError('');

        const form = e.target;
        const fd = new FormData(form);

        try {
            const res = await fetch(endpoint, { method: "POST", body: fd });

            if (!res.ok) {
                const errJson = await res.json().catch(() => ({}));
                throw new Error(errJson?.message || `HTTP ${res.status}`)
            }

            const json = await res.json();
            console.log(json);

            setStatus('success');
            form.reset();

            startCountdown(5, "/", {
                replace: true,
                state: { from: "contact-success" },
            });
        } catch (e) {
            setError(e.message || 'Network error');
            setStatus('error');
        }
    }

    return (
        <>
            <form className="contact-form" onSubmit={onSubmit} aria-labelledby="contact-form-title" noValidate>
                <h3 className="contact-form__title">Форма зворотного зв'язку</h3>
                <div className="contact-form__item">
                    <label className="contact-form__label" htmlFor="name">Ім'я*</label>
                    <input className="contact-form__input" type="text" id="name" name="name" placeholder="Ваше ім'я" required
                        minLength="2" maxLength="50" pattern="^[А-Яа-яЇїІіЄєҐґA-Za-z\s\-']+$"
                        title="Ім'я може містити лише літери, апостроф або дефіс"/>
                </div>

                <div className="contact-form__item">
                    <label className="contact-form__label" htmlFor="email">Email*</label>
                    <input className="contact-form__input" type="email" id="email" name="email" placeholder="Ваш email" required/>
                </div>

                <div className="contact-form__item">
                    <label className="contact-form__label" htmlFor="phone">Телефон</label>
                    <input className="contact-form__input" type="tel" id="phone" name="phone" placeholder="+380XXXXXXXXX"
                        pattern="^(\+?38)?\s?0\d{2}\s?\d{3}\s?\d{2}\s?\d{2}$" title="Введіть номер у форматі +380XXXXXXXXX"/>
                </div>

                <div className="contact-form__item">
                    <label className="contact-form__label" htmlFor="msg">Повідомлення*</label>
                    <textarea className="contact-form__textarea" id="msg" name="msg" placeholder="Ваше повідомлення" rows="5" required
                        minLength="10" maxLength="500"></textarea>
                </div>

                <p className="text-sm">Поля із зіркою (*) є обов'язковими</p>
                <button className="contact-form__button mr-2" disabled={status === 'loading'}>Надіслати</button>

                {status==='loading' && <small className="text-blue-400">Надсилання...</small>}
                {status==='error' && <small className="text-red-600">Помилка: {error}</small>}
                {status==='success' && <small className="text-green-600">Відправлено! Перевір відповідь у консолі.</small>}
            </form>
        </>
    )
}