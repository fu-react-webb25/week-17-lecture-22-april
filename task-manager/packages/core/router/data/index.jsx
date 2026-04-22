import { createBrowserRouter } from "react-router-dom";
import { Layout } from '@taskmanager/layout';
import { TaskPage } from '@taskmanager/taskpage';
import { StatPage } from '@taskmanager/statpage';

export const router = createBrowserRouter([
    {
        path : '/',
        element : <Layout />,
        children : [
            {
                index : true,
                element : <TaskPage />
            },
            {
                path : '/statistics',
                element : <StatPage />
            }
        ]
    }
]);