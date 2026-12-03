import {
    describe,
    it,
    expect,
    vi,
    afterEach
} from "vitest";

import { render, screen } from "@testing-library/react";

import App from "./App";

describe("TaskFlow frontend", () => {

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("should display the TaskFlow heading", () => {

        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue({
                ok: true,
                json: async () => []
            })
        );

        render(<App />);

        expect(
            screen.getByRole("heading", {
                name: "TaskFlow"
            })
        ).toBeInTheDocument();
    });

});