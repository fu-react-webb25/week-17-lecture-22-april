import { useRef } from "react";
import './index.css';
import { useTaskStore } from "@taskmanager/usetaskstore";

export const TaskInputForm = () => {
    const inputRef = useRef();
    const { addTask } = useTaskStore();

    const handleSubmit = (e) => {
        e.preventDefault();
        if(inputRef.current.value !== '') {
            addTask({
                title : inputRef.current.value,
                done : false
            })
            inputRef.current.value = '';
        }
    }

    return (
        <form className="form">
            <input 
                type="text" 
                className="form__input" 
                placeholder="ex. 10 armhävningar"
                aria-label="New task input"
                ref={ inputRef }
            />
            <button 
                className="form__button"
                onClick={ handleSubmit }
            >
                Add task
            </button>
        </form>
    )
}