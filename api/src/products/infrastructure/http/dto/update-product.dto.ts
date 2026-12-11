import { Transform } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsString,
  Min,
  Validate,
  ValidateIf,
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

const PRODUCT_CHANGE_FIELDS = ['name', 'price', 'stock', 'category'] as const;

function trimString(value: unknown): unknown {
  return typeof value === 'string' ? value.trim() : value;
}

/**
 * Una actualización vacía o compuesta únicamente por propiedades desconocidas
 * no representa un cambio. Esta restricción se evalúa sobre el objeto completo
 * para poder mirar los cuatro campos opcionales desde un solo validador.
 */
@ValidatorConstraint({ name: 'atLeastOneProductChange', async: false })
class AtLeastOneProductChangeConstraint
  implements ValidatorConstraintInterface
{
  validate(_value: unknown, args: ValidationArguments): boolean {
    const candidate = args.object as Record<string, unknown>;
    return PRODUCT_CHANGE_FIELDS.some(
      (field) => candidate[field] !== undefined,
    );
  }

  defaultMessage(): string {
    return 'debe enviar al menos uno de estos campos: name, price, stock o category';
  }
}

export class UpdateProductDto {
  @ValidateIf((_object, value) => value !== undefined)
  @Transform(({ value }) => trimString(value))
  @IsString({ message: 'name debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'name no puede estar vacío' })
  name?: string;

  @ValidateIf((_object, value) => value !== undefined)
  @IsNumber(
    { allowInfinity: false, allowNaN: false },
    { message: 'price debe ser un número finito' },
  )
  @Min(0, { message: 'price no puede ser negativo' })
  price?: number;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt({ message: 'stock debe ser un número entero' })
  @Min(0, { message: 'stock no puede ser negativo' })
  stock?: number;

  @ValidateIf((_object, value) => value !== undefined)
  @Transform(({ value }) => trimString(value))
  @IsString({ message: 'category debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'category no puede estar vacía' })
  category?: string;

  /**
   * Propiedad sintética, sin datos de negocio: permite ejecutar una regla
   * entre campos incluso cuando el cuerpo recibido no contiene ninguno.
   */
  @Validate(AtLeastOneProductChangeConstraint, { always: true })
  private readonly _atLeastOneField?: undefined;
}