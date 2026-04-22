import './index.css';
import { Link } from 'react-router-dom';

export const Navigation = () => {
    return (
        <nav className="nav">
            <Link className="nav__link" to="/">Tasks</Link>
            <Link className="nav__link" to="/statistics">Statistics</Link>
        </nav>
    )
}