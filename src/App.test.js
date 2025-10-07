import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

test('renders the home page with the main heading', () => {
  // Wrap the App in BrowserRouter because it uses routing (Routes, Route, etc.)
  render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
  
  // Look for the main heading text from your Home component
  const headingElement = screen.getByText(/Github LookUp/i);
  
  // Assert that the heading is present in the document
  expect(headingElement).toBeInTheDocument();
});