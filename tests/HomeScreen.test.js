import Page from '../app/page';
import { render, screen } from "@testing-library/react";

describe('HomeScreen', () => {
  it('renders the home screen', () => {
    const { getByText } = render(<Page />);
    expect(getByText('customi titteli tähän', { exact: false })).toBeInTheDocument();
  });
});