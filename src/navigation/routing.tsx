import type { FunctionComponent } from "react";
import { Route, Routes } from "react-router";
import { Home } from "../pages/home";
import { Characters } from "../pages/characters";
import { Comics } from "../pages/comics";
import { Creators } from "../pages/creators";
import { Navigation } from "../components/Navigation";

export const Routing: FunctionComponent = () => {
    return (
        <Navigation>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/characters" element={<Characters />} />
                <Route path="/comics" element={<Comics />} />
                <Route path="/creators" element={<Creators />} />
            </Routes>
        </Navigation>
    )
}