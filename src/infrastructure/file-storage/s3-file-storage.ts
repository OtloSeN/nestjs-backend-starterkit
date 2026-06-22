import fs                                 from 'fs';
import { Injectable }                     from '@nestjs/common';
import S3Provider                         from 'lib/s3/S3Provider';
import { FileStorage, IFileUploadParams } from 'src/domain/users/file-storage';

@Injectable()
export default class S3FileStorage implements FileStorage {
    async upload({ path, filepath, mimetype }: IFileUploadParams): Promise<void> {
        const readStream = fs.createReadStream(filepath);

        await S3Provider.client.putObject({
            key         : path,
            body        : readStream,
            contentType : mimetype
        });
    }

    getSignedUrl(path: string): Promise<string> {
        return S3Provider.client.getSignedObjectUrl({ key: path });
    }
}
