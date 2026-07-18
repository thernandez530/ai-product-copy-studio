"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Props = {
  productId: string;
  initial: {
    title: string | null;
    description: string | null;
    category: string | null;
    subcategory: string | null;
    status: string;
  };
  canModerate: boolean;
};

const STATUS_OPTIONS = [
  { value: "DRAFT", label: "Borrador" },
  { value: "IN_REVIEW", label: "Enviar a revisión" },
  { value: "APPROVED", label: "Aprobar" },
  { value: "REJECTED", label: "Rechazar" },
];

export function ProductForm({ productId, initial, canModerate }: Props) {
  const router = useRouter();
  const [title, setTitle] = useState(initial.title ?? "");
  const [description, setDescription] = useState(initial.description ?? "");
  const [category, setCategory] = useState(initial.category ?? "");
  const [subcategory, setSubcategory] = useState(initial.subcategory ?? "");
  const [status, setStatus] = useState(initial.status);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<Date | null>(null);

  async function handleSaveCopy() {
    setSaving(true);
    await fetch(`/api/products/${productId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, category, subcategory }),
    });
    setSaving(false);
    setSavedAt(new Date());
    router.refresh();
  }

  async function handleStatusChange(newStatus: string) {
    setStatus(newStatus);
    await fetch(`/api/products/${productId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    router.refresh();
  }

  return (
    <div className="space-y-5">
      <div>
        <label className="mb-1 block text-sm text-ink-900">Título</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full rounded-sm border border-ink-800/20 bg-white px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm text-ink-900">Descripción</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={8}
          className="w-full rounded-sm border border-ink-800/20 bg-white px-3 py-2 text-sm"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm text-ink-900">Categoría</label>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-sm border border-ink-800/20 bg-white px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-ink-900">Subcategoría</label>
          <input
            value={subcategory}
            onChange={(e) => setSubcategory(e.target.value)}
            className="w-full rounded-sm border border-ink-800/20 bg-white px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          onClick={handleSaveCopy}
          disabled={saving}
          className="rounded-sm bg-ink-950 px-4 py-2 text-sm font-medium text-paper-50 hover:bg-ink-900 disabled:opacity-50"
        >
          {saving ? "Guardando..." : "Guardar cambios"}
        </button>
        {savedAt && <span className="text-xs text-ink-700">Guardado a las {savedAt.toLocaleTimeString()}</span>}
      </div>

      {canModerate && (
        <div className="border-t border-ink-800/10 pt-4">
          <label className="mb-1 block text-sm text-ink-900">Estado de revisión</label>
          <select
            value={status}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="w-full max-w-xs rounded-sm border border-ink-800/20 bg-white px-3 py-2 text-sm"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}
