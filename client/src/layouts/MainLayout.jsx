import { Outlet } from "react-router";

const MainLayout = () => {
    return (
        <div className="min-h-screen bg-background text-text-primary">
            <Outlet />
        </div>
    );
};

export default MainLayout;