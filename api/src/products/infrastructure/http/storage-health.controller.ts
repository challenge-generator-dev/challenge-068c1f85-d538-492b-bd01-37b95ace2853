import {
  Controller,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  Post,
  ServiceUnavailableException,
} from '@nestjs/common';
import { StorageProvisionReport } from '../../core/models/storage-provision-report';
import { ProductStorageProvisioner } from '../provisioning/product-storage-provisioner';

@Controller('health/storage')
export class StorageHealthController {
  constructor(
    private readonly storageProvisioner: ProductStorageProvisioner,
  ) {}

  @Get()
  async checkStorage(): Promise<StorageProvisionReport> {
    return this.runStorageOperation(() =>
      this.storageProvisioner.checkStorage(),
    );
  }

  @Post()
  @HttpCode(HttpStatus.OK)
  async provisionStorage(): Promise<StorageProvisionReport> {
    return this.runStorageOperation(() =>
      this.storageProvisioner.provision(),
    );
  }

  private async runStorageOperation(
    operation: () => Promise<StorageProvisionReport>,
  ): Promise<StorageProvisionReport> {
    try {
      return await operation();
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }

      const message =
        error instanceof Error && error.message.trim().length > 0
          ? error.message
          : 'The storage backends could not be inspected';

      throw new ServiceUnavailableException({
        statusCode: HttpStatus.SERVICE_UNAVAILABLE,
        code: 'STORAGE_UNAVAILABLE',
        message,
        checkedAt: new Date().toISOString(),
      });
    }
  }
}