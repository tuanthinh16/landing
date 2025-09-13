import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ requestLocale }) => {
    const resolved = await requestLocale;
    const locale = typeof resolved === 'string' ? resolved : 'en';

    const messages = (await import(`../messages/${locale}.json`)).default;

    return {
        locale,
        messages,
    };
});
