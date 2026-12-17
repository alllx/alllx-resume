import {cleanup, render, screen, within} from '@testing-library/react';
import {afterEach, describe, expect, it} from 'vitest';
import {Experience} from './Experience';
import {experienceData} from './experienceData';

afterEach(cleanup);

describe('Experience', () => {
  it('renders the experience heading', () => {
    render(<Experience />);

    expect(screen.getByRole('heading', {name: 'Experience'})).toBeTruthy();
  });

  it('renders every experience entry and its details', () => {
    render(<Experience />);

    const entries = screen.getAllByRole('article');
    expect(entries).toHaveLength(experienceData.entries.length);

    experienceData.entries.forEach((entry, index) => {
      const article = entries[index];
      const articleContent = article.textContent ?? '';

      expect(articleContent).toContain(entry.company);
      expect(articleContent).toContain(entry.period);
      expect(articleContent).toContain(entry.location);
      expect(within(article).getByRole('heading', {level: 2, name: entry.title})).toBeTruthy();
      expect(articleContent).toContain(entry.projects.join(', '));

      const contributions = within(article).getAllByRole('listitem');
      expect(contributions).toHaveLength(entry.contributions.length);
      entry.contributions.forEach((contribution, contributionIndex) => {
        expect(contributions[contributionIndex].textContent).toBe(contribution);
      });

      const technologies = within(article).getByLabelText('Technologies');
      entry.technologies.forEach((technology) => {
        expect(within(technologies).getByText(technology)).toBeTruthy();
      });
    });
  });
});
