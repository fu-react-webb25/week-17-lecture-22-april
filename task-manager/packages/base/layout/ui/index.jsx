import './index.css';
import { Header } from '@taskmanager/header';
import { Outlet } from 'react-router-dom';

export const Layout = () => {
    return (
        <div className="app">
            <Header />
            <main className="page">
                <div className="wrapper">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}