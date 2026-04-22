import './index.css';
import { Navigation } from '@taskmanager/navigation';

export const Header = () => {
    return (
        <header className="header">
            <div className="wrapper">
                <h1 className="header__title">
                    Task Manager
                </h1>
                <Navigation />
            </div>
        </header>
    )
}