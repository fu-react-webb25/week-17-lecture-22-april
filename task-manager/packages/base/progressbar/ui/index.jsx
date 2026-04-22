import { useTaskStore } from "@taskmanager/usetaskstore"
import { useState, useEffect } from "react";
import './index.css';

export const ProgressBar = () => {
    const [progress, setProgress] = useState(0);
    const { tasks } = useTaskStore();

    useEffect(() => {
        const doneTasks = tasks.filter(t => t.done).length;
        setProgress((doneTasks / tasks.length) * 100);
    }, [tasks]);

    return (
        <section className="progress">
            <h3 className="progress__title">
                Du har klarat <span className={
                    progress < 50 
                    ? 'progress__count progress__count--red' 
                    : 'progress__count'
                    }>
                        {tasks.filter(t => t.done).length}
                    </span> av { tasks.length } uppgifter!
            </h3>
            <div className="progress__bar">
                <div 
                    className="progress__fill" 
                    style={{ width: `${progress}%` }}
                />
            </div>
            <p className="progress__percentage">{Math.round(progress)}%</p>
        </section>
    )
}