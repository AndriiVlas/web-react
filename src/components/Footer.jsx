export default function Footer() {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="footer">
            <div className="footer__inner">
                <p className="footer__brand">© {currentYear} Lab 11 by Vlasenko Andrii</p>
                <p>Побудувано на Vite + React</p>
            </div>
        </footer>
    )
}