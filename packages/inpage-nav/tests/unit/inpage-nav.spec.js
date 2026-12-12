/** @jest-environment jsdom */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { AUinpageNavLinks } from '../../src/js/react.js';

test.each([[undefined, 'in page navigation'], ['On this page', 'On this page']])(
  'exposes the navigation label for ariaLabel=%s',
  (ariaLabel, name) => {
    render(<AUinpageNavLinks title="Contents" sections={[]} ariaLabel={ariaLabel} />);
    expect(screen.getByRole('navigation', { name }).hasAttribute('arialabel')).toBe(false);
  },
);
