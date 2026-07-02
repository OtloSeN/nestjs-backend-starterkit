/* eslint-disable more/no-then */
import 'dotenv/config';
import 'reflect-metadata';
import { program }             from 'commander';
import { BadRequestException } from '@common/exceptions/BadRequestException';
import SecretsProvider         from 'lib/secrets/SecretsProvider';
import CreateAdmin             from 'src/workers/createAdmin';
import SeedRoles               from 'src/workers/seedRoles';

const WORKERS = {
    SeedRoles,
    CreateAdmin
};

program.argument('<serviceName>', 'Service to run');

program.action(async (serviceName: string) => {
    // Secrets must be loaded before appConfig (and everything importing it) is evaluated
    await SecretsProvider.load();

    const { default: appConfig } = await import('configs/appConfig');
    const { default: WorkerProvider } = await import('src/WorkerProvider');

    const workerProvider = new WorkerProvider(appConfig);

    await workerProvider.initApp();

    const nestApplication = workerProvider.getNestApplication();

    const service = nestApplication.get(WORKERS[serviceName]);

    await service.run({
        data : program.opts()
    });
});

program
    .parseAsync(process.argv)
    .then(() => process.exit(0))
    .catch(err => {
        if (err instanceof BadRequestException) {
            console.log(JSON.stringify(err.getResponse(), null, 4));
        } else {
            console.log(err);
        }

        process.exit(1);
    });
