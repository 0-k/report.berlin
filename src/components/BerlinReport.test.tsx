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
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Was ist kaputt?');
    expect(document.documentElement.lang).toBe('de');
  });

  it('falls back to English for other browsers', () => {
    setBrowserLanguage('fr-FR');
    render(<BerlinReport />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("What's broken?");
    expect(document.documentElement.lang).toBe('en');
  });

  it('lets ?lang= override the browser', () => {
    setBrowserLanguage('de-DE');
    window.history.replaceState(null, '', '/?lang=en');
    render(<BerlinReport />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("What's broken?");
  });

  it('switches language, updates the page title and remembers the choice', () => {
    setBrowserLanguage('de-DE');
    render(<BerlinReport />);
    fireEvent.click(screen.getByRole('button', { name: 'English' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("What's broken?");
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

  it('features Ordnungsamt-Online in the rule of thumb and tags it in its section', () => {
    setBrowserLanguage('de-DE');
    render(<BerlinReport />);
    expect(screen.getAllByRole('heading', { name: /Ordnungsamt-Online/ })).toHaveLength(1);
    expect(screen.getByText('Meistens richtig')).toBeInTheDocument();
    const rule = screen.getByRole('link', { name: /^Ordnungsamt-Online/ });
    expect(rule).toHaveAttribute('href', 'https://ordnungsamt.berlin.de/frontend/meldungNeu/wo');
  });

  it('filters entries by search words in either language and can clear the search', () => {
    setBrowserLanguage('en-GB');
    render(<BerlinReport />);
    const box = screen.getByRole('searchbox', { name: 'Search' });
    fireEvent.change(box, { target: { value: 'Laterne' } });
    expect(screen.getByText('1 result')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Street lighting' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 3, name: /Stromnetz/ })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(box).toHaveValue('');
    expect(screen.getByRole('navigation', { name: 'Sections' })).toBeInTheDocument();
  });

  it('says so when nothing matches', () => {
    setBrowserLanguage('de-DE');
    render(<BerlinReport />);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'xyzq' } });
    expect(screen.getByText('0 Treffer')).toBeInTheDocument();
    expect(screen.getByText('Nichts gefunden.')).toBeInTheDocument();
  });

  it('renders every category heading', () => {
    setBrowserLanguage('en-GB');
    render(<BerlinReport />);
    for (const name of [
      'Streets & public space',
      'Police & reports',
      'Buses & trains',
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
    const sbahn = screen.getByRole('link', { name: /^Website: S-Bahn Berlin \(/ });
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
