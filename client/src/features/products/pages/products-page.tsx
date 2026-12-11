// Página contenedora: el estado de productos, carga y error vive en useProductCrud.
// El estado de la vista (edición, confirmación de borrado, avisos) se gestiona de forma
// explícita con useReducer, sin reimplementar la lógica de la pieza CRUD.
import { useReducer } from 'react';
import { ProductForm } from '../components/product-form';
import { ProductTable } from '../components/product-table';
import type {
  Product,
  ProductChanges,
  ProductInput,
} from '../core/models/product.models';
import type { ProductGateway } from '../core/ports/product-gateway.port';
import { useProductCrud } from '../core/use-product-crud';
import { HttpProductGateway } from '../infrastructure/http-product-gateway';

const defaultGateway = new HttpProductGateway();

export interface ProductsPageProps {
  gateway?: ProductGateway;
}

interface ProductsPageState {
  editingProduct: Product | null;
  pendingDelete: Product | null;
  isSubmitting: boolean;
  deletingId: string | null;
  formError: string | null;
  deleteError: string | null;
  notice: string | null;
  dismissedError: string | null;
  formKey: number;
}

const INITIAL_STATE: ProductsPageState = {
  editingProduct: null,
  pendingDelete: null,
  isSubmitting: false,
  deletingId: null,
  formError: null,
  deleteError: null,
  notice: null,
  dismissedError: null,
  formKey: 0,
};

function pageReducer(
  state: ProductsPageState,
  patch: Partial<ProductsPageState>,
): ProductsPageState {
  return { ...state, ...patch };
}

function toErrorMessage(cause: unknown, fallback: string): string {
  if (cause instanceof Error && cause.message.trim().length > 0) {
    return cause.message;
  }

  if (typeof cause === 'string' && cause.trim().length > 0) {
    return cause;
  }

  return fallback;
}

export function ProductsPage({ gateway = defaultGateway }: ProductsPageProps) {
  const { products, loading, error, create, update, remove, reload } =
    useProductCrud(gateway);
  const [state, dispatch] = useReducer(pageReducer, INITIAL_STATE);

  const visibleError =
    error !== null && error !== state.dismissedError ? error : null;
  const isDeleting = state.deletingId !== null;

  const handleRetry = () => {
    dispatch({ dismissedError: null });
    void reload();
  };

  const handleEdit = (product: Product) => {
    dispatch({ editingProduct: product, formError: null, notice: null });
  };

  const handleCancelEdit = () => {
    dispatch({ editingProduct: null, formError: null });
  };

  const handleSubmit = async (input: ProductInput): Promise<void> => {
    const editing = state.editingProduct;

    dispatch({ isSubmitting: true, formError: null, notice: null });

    try {
      if (editing) {
        const changes: ProductChanges = { ...input };
        await update(editing.id, changes);
        dispatch({
          editingProduct: null,
          notice: `Producto "${input.name}" actualizado correctamente.`,
        });
      } else {
        await create(input);
        dispatch({
          formKey: state.formKey + 1,
          notice: `Producto "${input.name}" creado correctamente.`,
        });
      }
    } catch (cause) {
      dispatch({
        formError: toErrorMessage(
          cause,
          'No se pudo guardar el producto. Revisa los datos e inténtalo de nuevo.',
        ),
      });
    } finally {
      dispatch({ isSubmitting: false });
    }
  };

  const handleDeleteRequest = (product: Product) => {
    dispatch({ pendingDelete: product, deleteError: null, notice: null });
  };

  const handleCancelDelete = () => {
    if (isDeleting) {
      return;
    }

    dispatch({ pendingDelete: null, deleteError: null });
  };

  const handleConfirmDelete = async (): Promise<void> => {
    const target = state.pendingDelete;

    if (!target) {
      return;
    }

    const wasEditing = state.editingProduct?.id === target.id;

    dispatch({ deletingId: target.id, deleteError: null });

    try {
      await remove(target.id);
      dispatch({
        pendingDelete: null,
        notice: `Producto "${target.name}" eliminado correctamente.`,
      });

      if (wasEditing) {
        dispatch({ editingProduct: null, formError: null });
      }
    } catch (cause) {
      dispatch({
        deleteError: toErrorMessage(
          cause,
          'No se pudo eliminar el producto. Puedes reintentar o cancelar.',
        ),
      });
    } finally {
      dispatch({ deletingId: null });
    }
  };

  return (
    <main className="products-page">
      <header className="products-page__header">
        <h1>Productos</h1>
        <p>Crea, consulta, actualiza y elimina productos del catálogo.</p>
      </header>

      {visibleError ? (
        <div className="products-page__alert" role="alert">
          <p>{visibleError}</p>
          <div className="products-page__alert-actions">
            <button type="button" onClick={handleRetry}>
              Reintentar
            </button>
            <button
              type="button"
              onClick={() => dispatch({ dismissedError: error })}
            >
              Ocultar
            </button>
          </div>
        </div>
      ) : null}

      {state.notice ? (
        <div className="products-page__notice" role="status">
          <p>{state.notice}</p>
          <button
            type="button"
            aria-label="Cerrar mensaje"
            onClick={() => dispatch({ notice: null })}
          >
            Cerrar
          </button>
        </div>
      ) : null}

      <div className="products-page__layout">
        <section
          className="products-page__form-panel"
          aria-labelledby="products-page-form-title"
        >
          <h2 id="products-page-form-title">
            {state.editingProduct ? 'Editar producto' : 'Nuevo producto'}
          </h2>
          <ProductForm
            key={`${state.editingProduct?.id ?? 'new'}-${state.formKey}`}
            product={state.editingProduct}
            products={products}
            onSubmit={handleSubmit}
            onCancel={state.editingProduct ? handleCancelEdit : undefined}
            isSubmitting={state.isSubmitting}
            submitError={state.formError}
          />
        </section>

        <section
          className="products-page__list-panel"
          aria-labelledby="products-page-list-title"
        >
          <div className="products-page__list-header">
            <h2 id="products-page-list-title">Listado de productos</h2>
            <button type="button" onClick={handleRetry} disabled={loading}>
              Actualizar
            </button>
          </div>

          <ProductTable
            products={products}
            loading={loading}
            disabled={isDeleting}
            deletingId={state.deletingId}
            onEdit={handleEdit}
            onDelete={handleDeleteRequest}
          />
        </section>
      </div>

      {state.pendingDelete ? (
        <div className="products-page__dialog-backdrop">
          <section
            className="products-page__dialog"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="products-page-delete-title"
            aria-describedby="products-page-delete-description"
          >
            <h2 id="products-page-delete-title">Eliminar producto</h2>
            <p id="products-page-delete-description">
              ¿Seguro que quieres eliminar{' '}
              <strong>{state.pendingDelete.name}</strong>? Esta acción no se
              puede deshacer.
            </p>

            {state.deleteError ? (
              <p className="products-page__dialog-error" role="alert">
                {state.deleteError}
              </p>
            ) : null}

            <div className="products-page__dialog-actions">
              <button
                type="button"
                onClick={handleCancelDelete}
                disabled={isDeleting}
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  void handleConfirmDelete();
                }}
                disabled={isDeleting}
              >
                {isDeleting ? 'Eliminando…' : 'Eliminar'}
              </button>
            </div>
          </section>
        </div>
      ) : null}
    </main>
  );
}

export default ProductsPage;