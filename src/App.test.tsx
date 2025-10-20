import React from "react";
import {render, screen, waitFor} from "@testing-library/react";
import axios from "axios";
import NewsApp from "./App";

test('renders learn reaact link',() => {
  render(<NewsApp />);
  const linkElement = screen.getByText(/Tin tức/i);
  expect(linkElement).toBeInTheDocument();
});