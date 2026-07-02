export type TSecrets = Record<string, string | undefined>;

export interface ISecretsClient {
    getSecrets(): Promise<TSecrets> | TSecrets;
}
