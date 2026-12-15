import { useState } from 'react'
import { useForm } from 'react-hook-form'
import useNavigationCountdown from '../hooks/useNavigationCountdown'

export default function ContactFormRHF() {
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState('');
    const { startCountdown } = useNavigationCountdown();
    const endpoint = 'https://jsonplaceholder.typicode.com/posts';

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm({
        defaultValues: { name: '', email: '', phone: '', message: '' },
        mode: 'onSubmit'
    });

    async function onValid(data) {
        setStatus('loading');
        setError('');

        try {
            const res = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            
            if (!res.ok) {
                const errJson = await res.json().catch(() => ({}));
                throw new Error(errJson?.message || `HTTP ${res.status}`);
            }

            const json = await res.json();
            console.log('JSONPlaceholder:', json);
            setStatus('success');
            reset();

            startCountdown(5, "/", {
                replace: true,
                state: { from: "contact-success" },
            });
        } catch (e) {
            setError(e.message || 'Network error');
            setStatus('error');
        }
    }

    function onInvalid(formErrors) {
        console.warn('Form errors:', formErrors);
    }

    return (
        <form className="contact-form" onSubmit={handleSubmit(onValid, onInvalid)} noValidate>
            <h3 className="contact-form__title">Форма зворотного зв'язку</h3>
                <div className="contact-form__item">
                    <label className="contact-form__label" htmlFor="name">Ім'я*</label>
                    <input
                        id="name"
                        className="contact-form__input"
                        type="text"
                        placeholder="Ваше ім'я"
                        {...register('name', {
                            required: 'Вкажіть ПІБ',
                            minLength: { value: 2, message: 'Мінімум 2 символи' }
                        })}/>
                        <small className="text-red-600">{errors.name?.message}</small>
                </div>

                <div className="contact-form__item">
                    <label className="contact-form__label" htmlFor="email">Email*</label>
                    <input
                        id="email"
                        className="contact-form__input"
                        type="email"
                        placeholder="Ваш email"
                        {...register('email', {
                            required: 'Email обов\'язковий',
                            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Некоректний email'},
                        })}/>
                        <small className="text-red-600">{errors.email?.message}</small>
                </div>

                <div className="contact-form__item">
                    <label className="contact-form__label" htmlFor="phone">Телефон</label>
                    <input
                        id="phone"
                        className="contact-form__input"
                        type="tel"
                        placeholder="+380XXXXXXXXX"
                        {...register('phone', {
                            pattern: { value: /^(\+?38)?\s?0\d{2}\s?\d{3}\s?\d{2}\s?\d{2}$/, message: 'Некоректний номер телефона' }
                        })}/>
                        <small className="text-red-600">{errors.phone?.message}</small>
                </div>

                <div className="contact-form__item">
                    <label className="contact-form__label" htmlFor="msg">Повідомлення*</label>
                    <textarea
                        id="msg"
                        className="contact-form__textarea"
                        placeholder="Ваше повідомлення"
                        {...register('message', {
                            required: 'Вкажіть повідомлення',
                            minLength: { value: 10, message: 'Щонайменше 10 символів'},
                        })}
                    />
                    <small className="text-red-600">{errors.message?.message}</small>
                </div>
                
                <p className="text-sm">Поля із зіркою (*) є обов'язковими</p>
                <button className="contact-form__button mr-2" disabled={status === 'loading'}>Надіслати</button>

                {status==='loading' && <small className="text-blue-400">Надсилання...</small>}
                {status==='error' && <small className="text-red-600">Помилка: {error}</small>}
                {status==='success' && <small className="text-green-600">Відправлено! Перевір відповідь у консолі.</small>}
        </form>
    )
}