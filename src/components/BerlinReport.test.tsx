import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import BerlinReport from './BerlinReport';

function setBrowserLanguage(language: string) {
  vi.spyOn(window.navigator, 'language', 'get').mockReturnValue(language);
}

describe('BerlinReport', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState(null, '', '/');
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('follows a German browser', () => {
    setBrowserLanguage('de-DE');
    render(<BerlinReport />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Probleme in Berlin melden'
    );
    expect(document.documentElement.lang).toBe('de');
  });

  it('falls back to English for other browsers', () => {
    setBrowserLanguage('fr-FR');
    render(<BerlinReport />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Report problems in Berlin'
    );
    expect(document.documentElement.lang).toBe('en');
  });

  it('lets ?lang= override the browser', () => {
    setBrowserLanguage('de-DE');
    window.history.replaceState(null, '', '/?lang=en');
    render(<BerlinReport />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Report problems in Berlin'
    );
  });

  it('switches language, updates the page title and remembers the choice', () => {
    setBrowserLanguage('de-DE');
    render(<BerlinReport />);
    fireEvent.click(screen.getByRole('button', { name: 'English' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Report problems in Berlin'
    );
    expect(screen.getByRole('button', { name: 'English' })).toHaveAttribute('aria-pressed', 'true');
    expect(document.title).toContain('Report problems in Berlin');
    expect(window.localStorage.getItem('lang')).toBe('en');
  });

  it('shows the emergency numbers as phone links', () => {
    setBrowserLanguage('de-DE');
    render(<BerlinReport />);
    expect(screen.getByRole('link', { name: /^Anrufen 112:/ })).toHaveAttribute('href', 'tel:112');
    expect(screen.getByRole('link', { name: /^Anrufen 110:/ })).toHaveAttribute('href', 'tel:110');
  });

  it('features Ordnungsamt-Online once, not again in its category', () => {
    setBrowserLanguage('de-DE');
    render(<BerlinReport />);
    expect(screen.getAllByRole('heading', { name: 'Ordnungsamt-Online' })).toHaveLength(1);
    expect(screen.getByRole('link', { name: /Jetzt melden: Ordnungsamt-Online/ })).toHaveAttribute(
      'href',
      'https://ordnungsamt.berlin.de/frontend/meldungNeu/wo'
    );
  });

  it('renders every category heading', () => {
    setBrowserLanguage('en-GB');
    render(<BerlinReport />);
    for (const name of [
      'Streets & public space',
      'Police & reports',
      'Public transport',
      'Water, power, gas, heating',
      'Housing',
      'Other complaint offices',
    ]) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument();
    }
  });

  it('opens external sites in a new tab and uses the language-specific URL', () => {
    setBrowserLanguage('en-GB');
    render(<BerlinReport />);
    const sbahn = screen.getByRole('link', { name: /Open website: S-Bahn Berlin \(/ });
    expect(sbahn).toHaveAttribute('href', 'https://sbahn.berlin/en/contact');
    expect(sbahn).toHaveAttribute('target', '_blank');
    expect(sbahn).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('links hotlines with an international tel: number', () => {
    setBrowserLanguage('de-DE');
    render(<BerlinReport />);
    expect(screen.getByRole('link', { name: /Gasgeruch.*030 7872 72/ })).toHaveAttribute(
      'href',
      'tel:+4930787272'
    );
  });
});
