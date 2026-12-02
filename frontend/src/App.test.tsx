import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("WeatherXAI frontend foundation", () => {
  it("renders WeatherXAI branding, navigation, and disconnected placeholders", () => {
    render(<App />);

    expect(screen.getAllByText("WeatherXAI").length).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByRole("navigation", { name: /primary navigation/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Weather" })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Cyclone Intelligence" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "AI Assistant" })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "About" })).toBeInTheDocument();

    expect(screen.getByText(/services disconnected/i)).toBeInTheDocument();
    expect(screen.getByText("-- km/h")).toBeInTheDocument();
    expect(screen.getByText("-- hPa")).toBeInTheDocument();
    expect(
      screen.getByText(/live weather data is not connected yet/i)
    ).toBeInTheDocument();
  });

  it("displays the mandatory non-official IMD disclaimer and switches views", () => {
    render(<App />);

    expect(
      screen.getAllByText(
        /experimental ml research output — not an official imd warning/i
      ).length
    ).toBeGreaterThanOrEqual(1);

    fireEvent.click(screen.getByRole("link", { name: "Cyclone Intelligence" }));
    expect(
      screen.getByText(/cyclone ml inference service is not connected yet/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("link", { name: "AI Assistant" }));
    expect(
      screen.getByText(
        /conversational ai and voice services are not connected yet/i
      )
    ).toBeInTheDocument();
  });
});
