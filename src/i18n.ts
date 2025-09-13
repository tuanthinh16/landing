import { notFound } from 'next/navigation';
import { getRequestConfig } from 'next-intl/server';

// Can be imported from a shared config
const locales = ['en', 'vi'];

export default getRequestConfig(async ({ locale }) => {
    // Validate that the incoming `locale` parameter is valid
    const resolvedLocale = locale as string;
    if (!locales.includes(resolvedLocale)) notFound();

    const messages = (await import(`../messages/${resolvedLocale}.json`)).default;

    return {
        locale: resolvedLocale,
        messages,
    };
});
