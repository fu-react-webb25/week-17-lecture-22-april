import { useTaskStore } from '@taskmanager/usetaskstore';
import './index.css';
import { TaskInputForm } from '@taskmanager/taskinputform';
import { TaskItem } from '@taskmanager/taskitem';

export const TaskPage = () => {
    const { tasks } = useTaskStore();

    return (
        <div className="page__section">
            <h2 className="page__title">
                Alla dina uppgifter
            </h2>
            <h3 className="page__subtitle">
                Lägg till en ny uppgift och uppdatera när du är klar!
            </h3>
            <TaskInputForm />
            <ul className="page__list">
                {
                    tasks.map(task => {
                        return <TaskItem key={ task.id } task={ task } />
                    })
                }
            </ul>
        </div>
    )
}