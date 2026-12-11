import { Transform } from 'class-transformer';
import {
  IsDefined,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsString,
  Min,
} from 'class-validator';

/**
 * La validación HTTP rechaza espacios vacíos antes de que la petición llegue
 * al núcleo. No se convierten cadenas a números: el contrato exige tipos JSON
 * nativos para price y stock.
 */
function trimString(value: unknown): unknown {
  return typeof value === 'string' ? value.trim() : value;
}

export class CreateProductDto {
  @Transform(({ value }) => trimString(value))
  @IsDefined({ message: 'name es obligatorio' })
  @IsString({ message: 'name debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'name no puede estar vacío' })
  name: string;

  @IsDefined({ message: 'price es obligatorio' })
  @IsNumber(
    { allowInfinity: false, allowNaN: false },
    { message: 'price debe ser un número finito' },
  )
  @Min(0, { message: 'price no puede ser negativo' })
  price: number;

  @IsDefined({ message: 'stock es obligatorio' })
  @IsInt({ message: 'stock debe ser un número entero' })
  @Min(0, { message: 'stock no puede ser negativo' })
  stock: number;

  @Transform(({ value }) => trimString(value))
  @IsDefined({ message: 'category es obligatoria' })
  @IsString({ message: 'category debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'category no puede estar vacía' })
  category: string;
}