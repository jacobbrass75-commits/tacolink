"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { saveVendorMenuAction } from "@/app/vendor/actions";
import { QRCodePanel } from "@/components/vendor/qr-code-panel";
import type { MenuItem, Merchant } from "@/lib/merchants";
import { formatCurrency } from "@/lib/utils";

type EditableItem = Pick<
  MenuItem,
  "id" | "category" | "name" | "nameEs" | "description" | "descriptionEs" | "price"
>;

export function MenuBuilder({ merchant }: { merchant: Merchant }) {
  const [items, setItems] = useState<EditableItem[]>(
    merchant.menu.map((item) => ({
      id: item.id,
      category: item.category,
      name: item.name,
      nameEs: item.nameEs,
      description: item.description,
      descriptionEs: item.descriptionEs,
      price: item.price,
    })),
  );

  const categories = useMemo(
    () => Array.from(new Set(items.map((item) => item.category))).filter(Boolean),
    [items],
  );

  function updateItem(id: string, patch: Partial<EditableItem>) {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );
  }

  function addItem() {
    setItems((current) => [
      ...current,
      {
        id: `draft_${Date.now()}`,
        category: "Tacos",
        name: "New item",
        nameEs: "Nuevo platillo",
        description: "",
        descriptionEs: "",
        price: 0,
      },
    ]);
  }

  function removeItem(id: string) {
    setItems((current) => current.filter((item) => item.id !== id));
  }

  return (
    <form
      action={saveVendorMenuAction}
      className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]"
    >
      <input type="hidden" name="merchant_slug" value={merchant.slug} />
      <input type="hidden" name="items_json" value={JSON.stringify(items)} />
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-normal text-neutral-950">
              Menu builder
            </h1>
            <p className="mt-1 text-sm leading-6 text-neutral-600">
              Edit bilingual menu items and preview the customer-facing QR menu.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="secondary" onClick={addItem}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add item
            </Button>
            <Button type="submit">Save menu</Button>
          </div>
        </div>

        <div className="grid gap-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="grid gap-4 rounded-lg border border-neutral-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-neutral-950">
                    {item.name} / {item.nameEs}
                  </p>
                  <p className="text-sm text-neutral-600">
                    {item.category} - {formatCurrency(Number(item.price) || 0)}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor={`category-${item.id}`}>Category</Label>
                  <Input
                    id={`category-${item.id}`}
                    value={item.category}
                    onChange={(event) =>
                      updateItem(item.id, { category: event.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`name-${item.id}`}>English name</Label>
                  <Input
                    id={`name-${item.id}`}
                    value={item.name}
                    onChange={(event) =>
                      updateItem(item.id, { name: event.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`name-es-${item.id}`}>Spanish name</Label>
                  <Input
                    id={`name-es-${item.id}`}
                    value={item.nameEs}
                    onChange={(event) =>
                      updateItem(item.id, { nameEs: event.target.value })
                    }
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-[1fr_1fr_160px]">
                <div className="space-y-2">
                  <Label htmlFor={`description-${item.id}`}>English description</Label>
                  <Textarea
                    id={`description-${item.id}`}
                    value={item.description}
                    onChange={(event) =>
                      updateItem(item.id, { description: event.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`description-es-${item.id}`}>
                    Spanish description
                  </Label>
                  <Textarea
                    id={`description-es-${item.id}`}
                    value={item.descriptionEs}
                    onChange={(event) =>
                      updateItem(item.id, { descriptionEs: event.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`price-${item.id}`}>Price</Label>
                  <Input
                    id={`price-${item.id}`}
                    type="number"
                    min="0"
                    step="0.01"
                    value={item.price}
                    onChange={(event) =>
                      updateItem(item.id, { price: Number(event.target.value) })
                    }
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <aside className="space-y-5">
        <div className="rounded-lg border border-neutral-200 bg-white p-5 shadow-sm">
          <h2 className="text-base font-semibold tracking-normal text-neutral-950">
            Customer preview
          </h2>
          <p className="mt-1 text-sm text-neutral-600">{merchant.businessName}</p>
          <div className="mt-4 space-y-4">
            {categories.map((category) => (
              <div key={category}>
                <h3 className="border-b border-neutral-200 pb-2 text-sm font-semibold uppercase tracking-wide text-neutral-500">
                  {category}
                </h3>
                <div className="divide-y divide-neutral-100">
                  {items
                    .filter((item) => item.category === category)
                    .map((item) => (
                      <div key={item.id} className="py-3">
                        <div className="flex justify-between gap-3">
                          <p className="font-medium text-neutral-950">{item.name}</p>
                          <p className="font-semibold text-neutral-950">
                            {formatCurrency(Number(item.price) || 0)}
                          </p>
                        </div>
                        <p className="mt-1 text-sm text-neutral-600">{item.nameEs}</p>
                        <p className="mt-1 text-sm leading-6 text-neutral-600">
                          {item.description}
                        </p>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <QRCodePanel initialUrl={`http://localhost:3000/spot/${merchant.slug}`} />
      </aside>
    </form>
  );
}
