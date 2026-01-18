import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "../App";

test("entire app: adding a project displays it in the list below", () => {
    render(<App />);

    // 1. Fill out the 'Add Project' form
    fireEvent.change(screen.getByLabelText(/Title/i), {
        target: { value: "New Showcase Project" },
    });
    fireEvent.change(screen.getByLabelText(/Description/i), {
        target: { value: "Testing integration" },
    });

    // 2. Submit the form
    fireEvent.click(screen.getByRole('button', { name: /Add/i }));

    // 3. Verify it now exists in the Project List section
    const newEntry = screen.getByText(/New Showcase Project/i);
    expect(newEntry).toBeInTheDocument();
});