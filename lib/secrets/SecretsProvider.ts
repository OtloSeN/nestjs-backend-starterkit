import { ISecretsClient, TSecrets } from './interfaces/ISecretsClient';
import SecretsManagerClient         from './clients/SecretsManagerClient';
import EnvSecretsClient             from './clients/EnvSecretsClient';

export type TSecretsClients = 'AWS' | 'ENV';

export default class SecretsProvider {
    private static loadedSecrets : TSecrets;

    static get secrets(): TSecrets {
        if (!this.loadedSecrets) this.loadSync();

        return this.loadedSecrets;
    }

    static async load(params: ISecretsProviderLoadParams = {}) {
        const client = this.createClient(params);

        this.loadedSecrets = await client.getSecrets();

        return this.loadedSecrets;
    }

    private static createClient(params: ISecretsProviderLoadParams): ISecretsClient {
        const clientType = params.client || this.getClientTypeFromEnv();

        if (clientType === 'AWS') {
            const secretName = process.env.AWS_SECRETS_NAME;

            if (!secretName) {
                throw new Error('AWS_SECRETS_NAME is required when SECRETS_CLIENT=AWS');
            }

            return new SecretsManagerClient({
                secretName,
                region   : process.env.AWS_REGION,
                endpoint : process.env.AWS_ENDPOINT
            });
        }

        return new EnvSecretsClient();
    }

    private static getClientTypeFromEnv(): TSecretsClients {
        if (process.env.NODE_ENV === 'test') return 'ENV';

        return (process.env.SECRETS_CLIENT as TSecretsClients) || 'ENV';
    }

    /**
     * Sync fallback for entrypoints that can't await load() before importing appConfig
     * (typeorm CLI loading dataSource, jest tests). Only the ENV client can load synchronously.
     */
    private static loadSync() {
        if (this.getClientTypeFromEnv() === 'AWS') {
            throw new Error('Secrets are not loaded. Await SecretsProvider.load() before importing appConfig');
        }

        this.loadedSecrets = new EnvSecretsClient().getSecrets();
    }
}

interface ISecretsProviderLoadParams {
    client? : TSecretsClients;
}
