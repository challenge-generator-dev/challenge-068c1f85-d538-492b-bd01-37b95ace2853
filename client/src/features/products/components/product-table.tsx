import type { Product } from '../core/models/product.models';

export interface ProductTableProps {
  products: readonly Product[];
  loading?: boolean;
  disabled?: boolean;
  deletingId?: string | null;
  emptyMessage?: string;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

const priceFormatter = new Intl.NumberFormat('es-CO', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const dateFormatter = new Intl.DateTimeFormat('es-CO', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

function formatPrice(value: number): string {
  if (!Number.isFinite(value)) {
    return '—';
  }

  return `$${priceFormatter.format(value)}`;
}

function formatUpdatedAt(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Fecha no disponible';
  }

  return dateFormatter.format(date);
}

export function ProductTable({
  products,
  loading = false,
  disabled = false,
  deletingId = null,
  emptyMessage = 'No hay productos registrados. Usa el formulario para crear el primero.',
  onEdit,
  onDelete,
}: ProductTableProps) {
  if (loading && products.length === 0) {
    return (
      <div
        className="product-table product-table--loading"
        role="status"
        aria-live="polite"
      >
        <p>Cargando productos…</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="product-table product-table--empty">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="product-table" aria-busy={loading}>
      {loading ? (
        <p className="product-table__status" role="status" aria-live="polite">
          Actualizando productos…
        </p>
      ) : null}

      <div className="product-table__scroll">
        <table className="product-table__table">
          <caption className="product-table__caption">
            Listado de productos
          </caption>
          <thead>
            <tr>
              <th scope="col">Nombre</th>
              <th scope="col">Precio</th>
              <th scope="col">Stock</th>
              <th scope="col">Categoría</th>
              <th scope="col">Actualizado</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const isDeleting = deletingId === product.id;

              return (
                <tr key={product.id} data-product-id={product.id}>
                  <th scope="row" className="product-table__name">
                    {product.name}
                  </th>
                  <td className="product-table__price">
                    {formatPrice(product.price)}
                  </td>
                  <td
                    className={
                      product.stock === 0
                        ? 'product-table__stock product-table__stock--empty'
                        : 'product-table__stock'
                    }
                  >
                    {product.stock}
                  </td>
                  <td>{product.category}</td>
                  <td>
                    <time dateTime={product.updatedAt}>
                      {formatUpdatedAt(product.updatedAt)}
                    </time>
                  </td>
                  <td>
                    <div className="product-table__actions">
                      <button
                        type="button"
                        className="product-table__edit"
                        aria-label={`Editar ${product.name}`}
                        disabled={disabled || loading || isDeleting}
                        onClick={() => onEdit(product)}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className="product-table__delete"
                        aria-label={`Eliminar ${product.name}`}
                        disabled={disabled || loading || isDeleting}
                        onClick={() => onDelete(product)}
                      >
                        {isDeleting ? 'Eliminando…' : 'Eliminar'}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProductTable;