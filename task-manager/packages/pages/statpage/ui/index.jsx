import './index.css';
import { StatCard } from '@taskmanager/statcard';
import { useTaskStore } from '@taskmanager/usetaskstore';
import { ProgressBar } from '@taskmanager/progressbar';

export const StatPage = () => {
    const { tasks } = useTaskStore();
    return (
        <div className="page__section">
            <h2 className="page__title">
                Statistik
            </h2>
            <h3 className="page__subtitle">
                Här kan du följa dina framsteg!
            </h3>
            <section className="page__card-container">
                <StatCard 
                    icon="fa-solid fa-list-ul"
                    text="Totalt"
                    type="blue"
                    sum={ tasks.length }
                />
                <StatCard 
                    icon="fa-solid fa-check"
                    text="Klara"
                    type="green"
                    sum={ tasks.filter(t => t.done).length }
                />
                <StatCard 
                    icon="fa-solid fa-hourglass"
                    text="Kvar"
                    type="yellow"
                    sum={ tasks.filter(t => !t.done).length }
                />
            </section>
            <ProgressBar />
        </div>
    )
}