import type { AstroConfig } from 'astro'

import fr from './i18n/locales/fr'

export interface LocaleKeys
{
	[key: string]: LocaleKeys | string
}

export type LocalesKeys = Record<string, LocaleKeys>

export type I18nConfig = AstroConfig['i18n'] & { localeKeys?: LocalesKeys }

export const i18nLocales = [
	{
		codes: ['fr', 'fr_FR'],
		path: 'fr',
	},
] as const satisfies I18nConfig['locales']

export const i18nDefaultLocale = i18nLocales[0].path

export const i18nFallback = Object.fromEntries(
	i18nLocales.slice(1).map(({ path }) => [path, i18nDefaultLocale]),
) as Record<Exclude<typeof i18nLocales[number]['path'], typeof i18nDefaultLocale>, typeof i18nDefaultLocale>

export const i18n = {
	locales: i18nLocales,
	defaultLocale: i18nDefaultLocale,
	fallback: i18nFallback,
	localeKeys: {
		fr,
	},
	routing: {
		prefixDefaultLocale: false,
		redirectToDefaultLocale: false,
		fallbackType: 'rewrite',
	},
} as const satisfies I18nConfig
