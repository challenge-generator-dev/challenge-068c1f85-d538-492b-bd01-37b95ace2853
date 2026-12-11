export const STORAGE_STATUS = {
  ready: 'ready',
  created: 'created',
  missing: 'missing',
  unavailable: 'unavailable',
  skipped: 'skipped',
} as const;

export type StorageBackendStatus =
  (typeof STORAGE_STATUS)[keyof typeof STORAGE_STATUS];

export interface StorageProvisionReport {
  ready: boolean;
  dynamodb: string;
  mongodb: string;
  checkedAt: string;
}

export interface StorageProvisionReportInput {
  dynamodb: string;
  mongodb: string;
  checkedAt?: string | Date;
  ready?: boolean;
}

export function isOperationalStorageStatus(status: string): boolean {
  const normalized = status.trim().toLowerCase();
  return (
    normalized === STORAGE_STATUS.ready ||
    normalized === STORAGE_STATUS.created
  );
}

export function createStorageProvisionReport(
  input: StorageProvisionReportInput,
): StorageProvisionReport {
  const checkedAt =
    input.checkedAt instanceof Date
      ? input.checkedAt.toISOString()
      : input.checkedAt ?? new Date().toISOString();

  return {
    ready:
      input.ready ??
      (isOperationalStorageStatus(input.dynamodb) &&
        isOperationalStorageStatus(input.mongodb)),
    dynamodb: input.dynamodb,
    mongodb: input.mongodb,
    checkedAt,
  };
}

export const buildStorageProvisionReport = createStorageProvisionReport;