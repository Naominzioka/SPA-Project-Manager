import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import ProjectList from "../components/ProjectList";

describe("Project List Display", () => {
    const mockData = [
        { id: "1", title: "Project 1", description: "Description 1" },
        { id: "2", title: "Project 2", description: "Description 2" }
    ];

    test("filters projects based on search input", () => {
        render(<ProjectList projects={mockData} />);

        // Verify initial render of all projects
        expect(screen.getByText(/Project 1/i)).toBeInTheDocument();
        expect(screen.getByText(/Project 2/i)).toBeInTheDocument();

        // Use the placeholder from your mockup
        const searchInput = screen.getByPlaceholderText(/Search Projects/i);
        fireEvent.change(searchInput, { target: { value: "Project 1" } });

        // Assert Project 1 stays, Project 2 disappears
        expect(screen.getByText(/Project 1/i)).toBeInTheDocument();
        expect(screen.queryByText(/Project 2/i)).not.toBeInTheDocument();
    });
}); 
 