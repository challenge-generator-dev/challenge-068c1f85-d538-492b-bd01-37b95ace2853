// Formulario presentacional sin estado propio: los campos son no controlados y se
// reinician con `key` desde el contenedor. Las validaciones se muestran con la API
// nativa del navegador (setCustomValidity / reportValidity).
import type { FormEvent, ReactNode } from 'react';
import {
  PRODUCT_FIELDS,
  type Product,
  type ProductField,
  type ProductFieldErrors,
  type ProductInput,
} from '../core/models/product.models';

export interface ProductFormValues {
  name: string;
  price: string;
  stock: string;
  category: string;
}

export interface ProductValidationContext {
  products?: readonly Product[];
  currentProductId?: string;
}

export interface ProductValidationResult {
  errors: ProductFieldErrors;
  input: ProductInput | null;
}

export type ProductFormSubmitHandler = (
  input: ProductInput,
  productId?: string,
) => void | Promise<void>;

export interface ProductFormProps {
  product?: Product | null;
  initialValues?: ProductInput | null;
  products?: readonly Product[];
  onSubmit: ProductFormSubmitHandler;
  onCancel?: () => void;
  isSubmitting?: boolean;
  submitError?: string | null;
}

export const EMPTY_PRODUCT_FORM_VALUES: Readonly<ProductFormValues> = {
  name: '',
  price: '',
  stock: '',
  category: '',
};

function toFormValues(
  product: Product | null,
  initialValues: ProductInput | null,
): ProductFormValues {
  const source = product ?? initialValues;

  if (!source) {
    return { ...EMPTY_PRODUCT_FORM_VALUES };
  }

  return {
    name: source.name,
    price: String(source.price),
    stock: String(source.stock),
    category: source.category,
  };
}

export function validateProductForm(
  values: ProductFormValues,
  context: ProductValidationContext = {},
): ProductValidationResult {
  const errors: ProductFieldErrors = {};
  const name = values.name.trim();
  const category = values.category.trim();
  const priceText = values.price.trim();
  const stockText = values.stock.trim();

  let price = 0;
  let stock = 0;

  if (!name) {
    errors.name = 'El nombre del producto es obligatorio.';
  } else {
    const duplicated = context.products?.some(
      (product) =>
        product.id !== context.currentProductId &&
        product.name.trim().toLocaleLowerCase() ===
          name.toLocaleLowerCase(),
    );

    if (duplicated) {
      errors.name = 'Ya existe un producto con ese nombre.';
    }
  }

  if (!priceText) {
    errors.price = 'El precio es obligatorio.';
  } else {
    price = Number(priceText);
    if (!Number.isFinite(price) || price < 0) {
      errors.price = 'El precio debe ser un número mayor o igual que cero.';
    }
  }

  if (!stockText) {
    errors.stock = 'El stock es obligatorio.';
  } else {
    stock = Number(stockText);
    if (!Number.isInteger(stock) || stock < 0) {
      errors.stock = 'El stock debe ser un número entero mayor o igual que cero.';
    }
  }

  if (!category) {
    errors.category = 'La categoría es obligatoria.';
  }

  const hasErrors = PRODUCT_FIELDS.some((field) => Boolean(errors[field]));

  return {
    errors,
    input: hasErrors ? null : { name, price, stock, category },
  };
}

function readField(data: FormData, field: ProductField): string {
  const value = data.get(field);
  return typeof value === 'string' ? value : '';
}

function readFormValues(data: FormData): ProductFormValues {
  return {
    name: readField(data, 'name'),
    price: readField(data, 'price'),
    stock: readField(data, 'stock'),
    category: readField(data, 'category'),
  };
}

function markField(
  form: HTMLFormElement,
  field: ProductField,
  message: string | undefined,
): void {
  const control = form.elements.namedItem(field);

  if (control instanceof HTMLInputElement) {
    control.setCustomValidity(message ?? '');
    control.setAttribute('aria-invalid', String(Boolean(message)));
  }
}

function renderField(
  field: ProductField,
  label: string,
  defaults: ProductFormValues,
  options: {
    type: 'text' | 'number';
    disabled: boolean;
    autoComplete?: string;
    min?: string;
    step?: string;
    inputMode?: 'decimal' | 'numeric' | 'text';
  },
): ReactNode {
  return (
    <div className="product-form__field" key={field}>
      <label htmlFor={`product-form-${field}`}>{label}</label>
      <input
        id={`product-form-${field}`}
        name={field}
        type={options.type}
        defaultValue={defaults[field]}
        disabled={options.disabled}
        required
        autoComplete={options.autoComplete}
        min={options.min}
        step={options.step}
        inputMode={options.inputMode}
      />
    </div>
  );
}

export function ProductForm({
  product = null,
  initialValues = null,
  products = [],
  onSubmit,
  onCancel,
  isSubmitting = false,
  submitError = null,
}: ProductFormProps) {
  const isEditing = product !== null;
  const defaults = toFormValues(product, initialValues);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const form = event.currentTarget;
    const validation = validateProductForm(
      readFormValues(new FormData(form)),
      { products, currentProductId: product?.id },
    );

    for (const field of PRODUCT_FIELDS) {
      markField(form, field, validation.errors[field]);
    }

    if (!validation.input) {
      form.reportValidity();
      return;
    }

    await onSubmit(validation.input, product?.id);
  };

  const handleInput = (event: FormEvent<HTMLFormElement>): void => {
    const target = event.target;

    if (target instanceof HTMLInputElement) {
      target.setCustomValidity('');
      target.setAttribute('aria-invalid', 'false');
    }
  };

  return (
    <form
      className="product-form"
      aria-labelledby="product-form-title"
      aria-busy={isSubmitting}
      onSubmit={handleSubmit}
      onInput={handleInput}
      noValidate
    >
      <div className="product-form__header">
        <h2 id="product-form-title">
          {isEditing ? 'Editar producto' : 'Nuevo producto'}
        </h2>
        <p>Completa los datos del producto. Todos los campos son obligatorios.</p>
      </div>

      {submitError ? (
        <div className="product-form__alert" role="alert">
          {submitError}
        </div>
      ) : null}

      <div className="product-form__grid">
        {renderField('name', 'Nombre', defaults, {
          type: 'text',
          disabled: isSubmitting,
          autoComplete: 'off',
        })}
        {renderField('price', 'Precio', defaults, {
          type: 'number',
          disabled: isSubmitting,
          min: '0',
          step: '0.01',
          inputMode: 'decimal',
        })}
        {renderField('stock', 'Stock', defaults, {
          type: 'number',
          disabled: isSubmitting,
          min: '0',
          step: '1',
          inputMode: 'numeric',
        })}
        {renderField('category', 'Categoría', defaults, {
          type: 'text',
          disabled: isSubmitting,
          autoComplete: 'off',
        })}
      </div>

      <p className="product-form__status" role="status" aria-live="polite">
        {isSubmitting ? 'Guardando producto…' : ''}
      </p>

      <div className="product-form__actions">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? 'Guardando…'
            : isEditing
              ? 'Guardar cambios'
              : 'Crear producto'}
        </button>
        {onCancel ? (
          <button type="button" onClick={onCancel} disabled={isSubmitting}>
            Cancelar
          </button>
        ) : null}
      </div>
    </form>
  );
}

export default ProductForm;