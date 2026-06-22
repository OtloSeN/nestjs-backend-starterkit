export const FILE_STORAGE = Symbol('FILE_STORAGE');

export interface IFileUploadParams {
    path     : string;
    filepath : string;
    mimetype : string;
}

export interface FileStorage {
    upload(params: IFileUploadParams): Promise<void>;
    getSignedUrl(path: string): Promise<string>;
}
