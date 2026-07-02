import { SecretsManagerClient as AwsSecretsManagerClient, GetSecretValueCommand } from '@aws-sdk/client-secrets-manager';
import { ISecretsClient, TSecrets }                                               from '../interfaces/ISecretsClient';

export default class SecretsManagerClient implements ISecretsClient {
    private readonly secretName : string;

    private readonly client : AwsSecretsManagerClient;

    constructor(args: ISecretsManagerClientArgs) {
        this.secretName = args.secretName;

        // Credentials are resolved by the AWS SDK default chain (env vars locally, IAM role in production)
        this.client = new AwsSecretsManagerClient({
            region   : args.region,
            endpoint : args.endpoint
        });
    }

    async getSecrets(): Promise<TSecrets> {
        const response = await this.client.send(new GetSecretValueCommand({
            SecretId : this.secretName
        }));

        if (!response.SecretString) {
            throw new Error(`Secret "${this.secretName}" has no SecretString`);
        }

        return JSON.parse(response.SecretString);
    }
}

interface ISecretsManagerClientArgs {
    secretName : string;
    region     : string;
    endpoint?  : string;
}
