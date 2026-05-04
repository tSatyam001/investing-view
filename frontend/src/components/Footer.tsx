import { Monitor, Moon, SunMedium, Zap } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Link } from 'react-router-dom';

import { cn } from '@/lib/utils';

const productLinks = [
  { label: 'IPO', to: '/ipo' },
  { label: 'Stocks', to: '/screener' },
  { label: 'MF' },
  { label: 'Crypto', to: '/crypto' },
  { label: 'Calculators', to: '/calculators' },
  { label: 'Learning' },
];

const teamItems = ['About us', 'Support'];

const themeItems = [
  { label: 'Light', value: 'light', icon: SunMedium },
  { label: 'Dark', value: 'dark', icon: Moon },
  { label: 'Auto', value: 'system', icon: Monitor },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { theme, setTheme } = useTheme();

  return (
    <footer className="relative border-t border-border bg-[linear-gradient(180deg,hsl(var(--card))_0%,hsl(var(--background))_100%)] text-foreground">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="mx-auto w-full max-w-[1320px] px-6 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Link to="/" className="inline-flex items-center">
              <span className="text-[2.35rem] font-medium tracking-[-0.05em] text-foreground sm:text-[2.9rem]">
                InvestingView
              </span>
            </Link>

            <p className="mt-8 max-w-[640px] text-[2rem] font-medium leading-tight text-foreground sm:text-[2.15rem]">
              Stock analysis and screening workspace
            </p>

            <div className="mt-9 space-y-2 text-[1.05rem] text-muted-foreground">
              <p>InvestingView Analytics © 2024-{currentYear}</p>
              <p>
                Made with <span className="text-red-400">♥</span> for focused investors.
              </p>
            </div>

            <p className="mt-8 max-w-[680px] text-[1.05rem] text-muted-foreground">
              Data shown depends on connected market tools and external sources.
            </p>

            <a
              href="#"
              className="mt-8 inline-block text-[1.05rem] text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground"
            >
              Terms & Privacy.
            </a>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[1.15rem] font-semibold tracking-[-0.02em] text-foreground">
              Products
            </h4>
            <nav className="mt-6 space-y-4" aria-label="Product links">
              {productLinks.map((link) =>
                link.to ? (
                  <Link
                    key={link.label}
                    to={link.to}
                    className="block text-[1.05rem] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <span key={link.label} className="block text-[1.05rem] text-muted-foreground">
                    {link.label}
                  </span>
                ),
              )}

              <Link
                to="/screener"
                className="mt-6 inline-flex items-center gap-2 rounded-xl border border-primary/40 bg-primary/10 px-5 py-3 text-sm font-semibold tracking-[0.18em] text-primary transition-colors hover:bg-primary/15"
              >
                <Zap className="h-4 w-4" />
                EXPLORE
              </Link>
            </nav>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[1.15rem] font-semibold tracking-[-0.02em] text-foreground">
              Team
            </h4>
            <div className="mt-6 space-y-4">
              {teamItems.map((item) => (
                <p key={item} className="text-[1.05rem] text-muted-foreground">
                  {item}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-[1.15rem] font-semibold tracking-[-0.02em] text-foreground">
              Theme
            </h4>
            <div className="mt-6 space-y-4">
              {themeItems.map(({ label, value, icon: Icon }) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={theme === value}
                  onClick={() => setTheme(value)}
                  className={cn(
                    'flex items-center gap-3 text-[1.05rem] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background',
                    theme === value && 'font-semibold text-foreground',
                  )}
                >
                  <Icon
                    className={cn(
                      'h-5 w-5 text-muted-foreground transition-colors',
                      theme === value && 'text-primary',
                    )}
                  />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
