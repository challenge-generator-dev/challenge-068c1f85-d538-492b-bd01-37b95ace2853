import { Product, ProductPatch } from '../products/core/models/product.models';
import { ProductWriteOptimizer } from '../products/core/product-write-optimizer';

function buildProduct(overrides: Partial<Product> = {}): Product {
  const now = new Date('2026-02-15T09:30:00.000Z').toISOString();

  return {
    id: 'product-7',
    name: 'Monitor 24 pulgadas',
    price: 650000,
    stock: 8,
    category: 'Pantallas',
    createdAt: now,
    updatedAt: now,
    ...overrides,
  };
}

describe('ProductWriteOptimizer', () => {
  it('Parche limitado a campos modificados', () => {
    const optimizer = new ProductWriteOptimizer();
    const current = buildProduct();

    const patch = optimizer.buildPatch(current, {
      name: 'Monitor 27 pulgadas',
    });

    expect(patch).toEqual({ name: 'Monitor 27 pulgadas' });
    expect(patch).not.toHaveProperty('id');
    expect(patch).not.toHaveProperty('price');
    expect(optimizer.hasChanges(patch)).toBe(true);
  });

  it('Diagnóstico de una actualización sin cambios', () => {
    const optimizer = new ProductWriteOptimizer();
    const current = buildProduct();
    const changes = {
      name: current.name,
      price: current.price,
      stock: current.stock,
      category: current.category,
    };

    const patch = optimizer.buildPatch(current, changes);

    expect(patch).toEqual({});
    expect(optimizer.hasChanges(patch)).toBe(false);

    const writes: ProductPatch[] = [];
    if (optimizer.hasChanges(patch)) {
      writes.push(patch);
    }

    expect(writes).toHaveLength(0);
  });

  it('Parche de varios campos sin identificador', () => {
    const optimizer = new ProductWriteOptimizer();
    const current = buildProduct();

    const patch = optimizer.buildPatch(current, {
      name: 'Monitor curvo',
      price: 899000,
    });

    expect(patch).toEqual({
      name: 'Monitor curvo',
      price: 899000,
    });
    expect(patch).not.toHaveProperty('id');
    expect(patch).not.toHaveProperty('stock');
    expect(patch).not.toHaveProperty('category');
    expect(patch).not.toHaveProperty('createdAt');
    expect(patch).not.toHaveProperty('updatedAt');
  });
});