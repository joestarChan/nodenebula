// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders nodenebula title', () => {
    render(<App />);
    const titleElement = screen.getByText(/nodenebula/i);
    expect(titleElement).toBeInTheDocument();
});
