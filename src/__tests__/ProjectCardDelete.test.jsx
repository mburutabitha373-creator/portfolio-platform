import { render, screen, fireEvent } from "@testing-library/react";
import { test, expect, vi } from "vitest";
import ProjectCard from "../components/ProjectCard";

test("deletes project when delete button is clicked", () => {
  const project = {
    id: 1,
    title: "Test Project",
    description: "Test Description"
  };

  const deleteProject = vi.fn(); // mock function

  render(
    <ProjectCard project={project} deleteProject={deleteProject} />
  );

  const button = screen.getByText("Delete");
  fireEvent.click(button);

  expect(deleteProject).toHaveBeenCalledTimes(1);
  expect(deleteProject).toHaveBeenCalledWith(1);
});