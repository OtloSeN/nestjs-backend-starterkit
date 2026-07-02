import { ISecretsClient, TSecrets } from '../interfaces/ISecretsClient';

export default class EnvSecretsClient implements ISecretsClient {
    getSecrets(): TSecrets {
        return { ...process.env };
    }
}
