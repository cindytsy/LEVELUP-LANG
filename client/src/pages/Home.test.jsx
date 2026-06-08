import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Home from './Home.jsx';

describe('Home page', () => {
  test('renders the main heading', () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    );

    expect(screen.getByText(/Pass your target language exam/i)).toBeInTheDocument();
  });
});
