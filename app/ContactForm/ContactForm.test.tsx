import {cleanup, fireEvent, render, screen} from '@testing-library/react';
import {afterEach, describe, expect, it, vi} from 'vitest';
import {MemoryRouter} from 'react-router';
import {ContactForm} from './ContactForm';

function renderContactForm() {
  return render(
    <MemoryRouter>
      <ContactForm />
    </MemoryRouter>,
  );
}

function fillForm() {
  fireEvent.change(screen.getByRole('textbox', {name: 'Topic'}), {
    target: {value: 'Project question'},
  });
  fireEvent.change(screen.getByRole('textbox', {name: 'Contact Email'}), {
    target: {value: 'person@example.com'},
  });
  fireEvent.change(screen.getByRole('textbox', {name: 'Message'}), {
    target: {value: 'I would like to discuss a project.'},
  });
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('ContactForm', () => {
  it('renders the contact fields and submit button', () => {
    renderContactForm();

    expect(screen.getByRole('heading', {name: 'Contact Me'})).toBeTruthy();
    expect(screen.getByRole('textbox', {name: 'Topic'})).toBeTruthy();
    expect(screen.getByRole('textbox', {name: 'Contact Email'})).toBeTruthy();
    expect(screen.getByRole('textbox', {name: 'Message'})).toBeTruthy();
    expect(screen.getByRole('button', {name: 'Send'})).toBeTruthy();
  });

  it('shows a pending state while the message is being sent', () => {
    vi.useFakeTimers();
    renderContactForm();
    fillForm();

    fireEvent.click(screen.getByRole('button', {name: 'Send'}));

    expect(screen.getByRole('button', {name: 'Sending...'}).hasAttribute('disabled')).toBe(true);
  });
});
