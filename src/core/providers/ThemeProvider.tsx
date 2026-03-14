import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { diffsome } from '@/core/lib/diffsome';

// Theme component types
type ThemeModule = {
  Header: React.ComponentType<any>;
  Footer: React.ComponentType<any>;
  PostCard: React.ComponentType<any>;
  PostList: React.ComponentType<any>;
  CommentList: React.ComponentType<any>;
  BlogCommentList: React.ComponentType<any>;
  ProductCard: React.ComponentType<any>;
  ProductReviews: React.ComponentType<any>;
  ReviewForm: React.ComponentType<any>;
  ServiceCard: React.ComponentType<any>;
  BoardHeader: React.ComponentType<any>;
  DynamicFormField: React.ComponentType<any>;
  NavLink: React.ComponentType<any>;
  ErrorState: React.ComponentType<any>;
  EmptyState: React.ComponentType<any>;
  LoadingState: React.ComponentType<any>;
  HomePage?: React.ComponentType<any>;
};

type TemplateContent = {
  theme: string;
  site: { name: string; tagline: string; logo: string | null };
  hero: { title: string; subtitle: string; cta_text: string; cta_link: string; background_image: string };
  about: { title: string; description: string };
  footer: { copyright: string; social: { instagram: string; twitter: string; facebook: string } };
};

type ThemeContextType = {
  theme: ThemeModule | null;
  themeName: string;
  content: TemplateContent | null;
  loading: boolean;
};

const ThemeContext = createContext<ThemeContextType>({
  theme: null,
  themeName: 'default',
  content: null,
  loading: true,
});

// Vite dynamic imports for all themes
const themeImports: Record<string, () => Promise<ThemeModule>> = {
  'default': () => import('@/themes/default/index') as Promise<ThemeModule>,
  'neon-cyber': () => import('@/themes/neon-cyber/index') as Promise<ThemeModule>,
  'earth-organic': () => import('@/themes/earth-organic/index') as Promise<ThemeModule>,
  'brutalist': () => import('@/themes/brutalist/index') as Promise<ThemeModule>,
  'pastel-dream': () => import('@/themes/pastel-dream/index') as Promise<ThemeModule>,
  'dark-luxury': () => import('@/themes/dark-luxury/index') as Promise<ThemeModule>,
  'retro-pop': () => import('@/themes/retro-pop/index') as Promise<ThemeModule>,
  'japanese-zen': () => import('@/themes/japanese-zen/index') as Promise<ThemeModule>,
  'glassmorphism': () => import('@/themes/glassmorphism/index') as Promise<ThemeModule>,
  'warm-cafe': () => import('@/themes/warm-cafe/index') as Promise<ThemeModule>,
  'sunset-gradient': () => import('@/themes/sunset-gradient/index') as Promise<ThemeModule>,
  'monochrome': () => import('@/themes/monochrome/index') as Promise<ThemeModule>,
  'tropical': () => import('@/themes/tropical/index') as Promise<ThemeModule>,
  'indie-craft': () => import('@/themes/indie-craft/index') as Promise<ThemeModule>,
  'arctic-clean': () => import('@/themes/arctic-clean/index') as Promise<ThemeModule>,
  'magazine-editorial': () => import('@/themes/magazine-editorial/index') as Promise<ThemeModule>,
};

const FALLBACK_THEME = 'default';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeModule | null>(null);
  const [themeName, setThemeName] = useState('default');
  const [content, setContent] = useState<TemplateContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadTheme() {
      try {
        // 1. Check URL param override
        const urlParams = new URLSearchParams(window.location.search);
        const themeOverride = urlParams.get('theme');

        // 2. Fetch template content from API
        let templateContent: TemplateContent | null = null;
        try {
          const res = await fetch(`https://diffsome.com/api/${diffsome.tenantId}/template-content`);
          if (res.ok) {
            templateContent = await res.json();
          }
        } catch {
          // API unavailable, use defaults
        }

        if (cancelled) return;

        // 3. Determine theme name (URL param > API > fallback)
        const resolvedTheme = themeOverride || templateContent?.theme || FALLBACK_THEME;
        setThemeName(resolvedTheme);
        setContent(templateContent);

        // 4. Load theme module
        const importFn = themeImports[resolvedTheme] || themeImports[FALLBACK_THEME];
        const mod = await importFn();

        if (cancelled) return;
        setTheme(mod);
      } catch (err) {
        console.error('Failed to load theme:', err);
        try {
          const mod = await themeImports[FALLBACK_THEME]();
          if (!cancelled) setTheme(mod);
        } catch {
          console.error('Failed to load fallback theme');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadTheme();
    return () => { cancelled = true; };
  }, []);

  const value = useMemo(() => ({ theme, themeName, content, loading }), [theme, themeName, content, loading]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx.theme) {
    throw new Error('useTheme must be used within a ThemeProvider with a loaded theme');
  }
  return ctx;
}

export function useThemeComponents() {
  const { theme } = useTheme();
  return theme!;
}

export function useTemplateContent() {
  const { content } = useTheme();
  return content;
}
