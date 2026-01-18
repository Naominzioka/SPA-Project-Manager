import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import ProjectForm from "../components/ProjectForm";
import {vi} from "vitest"

test("submits the form with title and description", () => {
    const onProjectFormSubmit = vi.fn();
    render(<ProjectForm onProjectFormSubmit={onProjectFormSubmit} />);

    // Match the labels exactly as seen in the mockup
    fireEvent.change(screen.getByLabelText(/Title/i), {
        target: { value: "Project 1" },
    });

    fireEvent.change(screen.getByLabelText(/Description/i), {
        target: { value: "Description of the project" },
    });

    // Match the "Add" button text
    fireEvent.click(screen.getByRole('button', { name: /Add/i }));

    expect(onProjectFormSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
            title: "Project 1",
            description: "Description of the project",
        })
    );
});