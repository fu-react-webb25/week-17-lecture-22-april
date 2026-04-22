import { useTaskStore } from '@taskmanager/usetaskstore';
import './index.css';

export const TaskItem = ({ task }) => {
    const { toggleDone, removeTask } = useTaskStore();
    return (
        <li className={ !task.done ? 'task' : 'task task--done'}>
            <input 
                type="checkbox" 
                className="task__checkbox"
                onChange={ () => toggleDone(task.id)}
                checked={ task.done }
            />
            <h4 
            className="task__title"
            >{ task.title }</h4>
            <i 
                className="task__icon fa-regular fa-trash-can"
                onClick={ () => removeTask(task.id) }
            ></i>
        </li>
    )
}