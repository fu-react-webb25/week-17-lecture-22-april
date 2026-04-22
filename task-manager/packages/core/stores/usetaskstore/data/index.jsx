import { create } from 'zustand';

export const useTaskStore = create((set) => ({
    tasks : [
        { id: 4829103746, title: "Drick vatten", done: false },
        { id: 7391058264, title: "Blunda 10 sek", done: false },
        { id: 9182736450, title: "Sträck på dig", done: false },
        { id: 5647382910, title: "Kolla vädret", done: false },
        { id: 1029384756, title: "Tappa mobilen", done: false },
        { id: 6758493021, title: "Le lite", done: false },
        { id: 8473629105, title: "Kolla klockan", done: false },
        { id: 2938475610, title: "Sucka högt", done: false },
        { id: 5566778899, title: "Ta ett steg", done: false },
        { id: 6677889900, title: "Gör ingenting", done: false }
    ],
    addTask : (task) => set((state) => ({ tasks: [...state.tasks, { ...task, id: Date.now() }]})),
    toggleDone : (taskId) => set((state) => ({
        tasks: state.tasks.map(task =>
            task.id === taskId ? { ...task, done: !task.done } : task
        )
    })),
    removeTask : (taskId) => set((state) => ({
        tasks: state.tasks.filter(task => task.id !== taskId)
    }))
}));