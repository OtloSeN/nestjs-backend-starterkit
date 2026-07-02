import 'dotenv/config';
import 'reflect-metadata';
import SecretsProvider from 'lib/secrets/SecretsProvider';

(async function bootstrap() {
    // Secrets must be loaded before appConfig (and everything importing it) is evaluated
    await SecretsProvider.load();

    const { default: appConfig } = await import('configs/appConfig');
    const { default: AppProvider } = await import('src/AppProvider');

    const appProvider = new AppProvider(appConfig);

    await appProvider.initApp();
    await appProvider.start();
}()).catch(err => {
    console.error(err);

    process.exit(1);
});
