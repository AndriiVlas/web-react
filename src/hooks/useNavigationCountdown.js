import { useCallback, useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router"

export default function useNavigationCountdown() {
    const navigate = useNavigate();
    const [secondsLeft, setSecondsLeft] = useState(0);
    const timerRef = useRef(null);
    const navRef = useRef(null);

    const startCountdown = useCallback(
        (seconds, to, options = {}) => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
            
            navRef.current = { to, options };
            setSecondsLeft(seconds);

            timerRef.current = setInterval(() => {
                setSecondsLeft((prev) => {
                    if (prev <= 1) {
                        clearInterval(timerRef.current);
                        timerRef.current = null;
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }, [navigate]
    );

    useEffect(() => {
        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        };
    }, []);

    useEffect(() => {
        if (secondsLeft === 0 && navRef.current) {
            const { to, options } = navRef.current;
            navRef.current = null;
            navigate(to, options);
        }
    }, [navigate, secondsLeft]);

    return { secondsLeft, startCountdown };
}