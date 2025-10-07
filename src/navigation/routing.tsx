import type { FunctionComponent } from "react";
import { Route, Routes } from "react-router";
import { Home } from "../pages/home";

export const Routing: FunctionComponent = () => {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
        </Routes>
    )
}