// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  BadRequestException,
  Body,
  ConflictException,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  NotFoundException,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ProductCatalogService } from '../../core/product-catalog.service';
import { ProductNotFoundError } from '../../core/models/product-not-found.error';
import {
  Product,
  ProductChanges,
  ProductInput,
} from '../../core/models/product.models';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productCatalog: ProductCatalogService) {}

  @Post()
  async create(@Body() dto: CreateProductDto): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  @Get()
  async list(): Promise<Product[]> {
    return this.run(() => this.productCatalog.listProducts());
  }

  @Get(':id')
  async getById(@Param('id') id: string): Promise<Product> {
    return this.run(() => this.productCatalog.getProduct(id));
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateProductDto,
  ): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string): Promise<void> {
    await this.run(() => this.productCatalog.deleteProduct(id));
  }

  private toProductInput(dto: CreateProductDto): ProductInput {
    return {
      name: dto.name,
      price: dto.price,
      stock: dto.stock,
      category: dto.category,
    };
  }

  private toProductChanges(dto: UpdateProductDto): ProductChanges {
    const changes: ProductChanges = {};

    if (dto.name !== undefined) {
      changes.name = dto.name;
    }
    if (dto.price !== undefined) {
      changes.price = dto.price;
    }
    if (dto.stock !== undefined) {
      changes.stock = dto.stock;
    }
    if (dto.category !== undefined) {
      changes.category = dto.category;
    }

    return changes;
  }

  private async run<T>(operation: () => Promise<T>): Promise<T> {
    try {
      return await operation();
    } catch (error) {
      throw this.toHttpException(error);
    }
  }

  private toHttpException(error: unknown): Error {
    if (error instanceof HttpException) {
      return error;
    }

    if (ProductNotFoundError.isInstance(error)) {
      return new NotFoundException(error.toJSON());
    }

    const message = this.errorMessage(error);

    if (this.isConflict(error, message)) {
      return new ConflictException({
        statusCode: HttpStatus.CONFLICT,
        code: 'PRODUCT_CONFLICT',
        message,
      });
    }

    if (this.isValidationError(error, message)) {
      return new BadRequestException({
        statusCode: HttpStatus.BAD_REQUEST,
        code: 'INVALID_PRODUCT',
        message,
      });
    }

    return error instanceof Error ? error : new Error(message);
  }

  private isConflict(error: unknown, message: string): boolean {
    const candidate = this.asErrorRecord(error);
    const name = typeof candidate.name === 'string' ? candidate.name : '';
    const code =
      candidate.code === undefined ? '' : String(candidate.code);
    const searchable = `${name} ${code}`;

    return (
      candidate.statusCode === HttpStatus.CONFLICT ||
      candidate.status === HttpStatus.CONFLICT ||
      code === '11000' ||
      /duplicate|conflict|conditionalcheckfailed/i.test(searchable) ||
      /already exists|duplicate|conflict|ya existe|duplicad/i.test(message)
    );
  }

  private isValidationError(error: unknown, message: string): boolean {
    const candidate = this.asErrorRecord(error);
    const name = typeof candidate.name === 'string' ? candidate.name : '';
    const code =
      candidate.code === undefined ? '' : String(candidate.code);
    const searchable = `${name} ${code}`;

    return (
      /validation|invalid/i.test(searchable) ||
      /must be|required|invalid|at least one|non-negative|greater than|cannot be|no puede|negativ|vac[ií]o|empty/i.test(
        message,
      )
    );
  }

  private asErrorRecord(error: unknown): Record<string, unknown> {
    return typeof error === 'object' && error !== null
      ? (error as Record<string, unknown>)
      : {};
  }

  private errorMessage(error: unknown): string {
    if (error instanceof Error && error.message.trim().length > 0) {
      return error.message;
    }

    if (typeof error === 'string' && error.trim().length > 0) {
      return error;
    }

    return 'Unexpected product catalog error';
  }
}