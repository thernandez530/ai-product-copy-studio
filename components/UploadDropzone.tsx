"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Props = {
  availableProviders: string[];
};

const PROVIDER_LABEL: Record<string, string> = {
  OPENAI: "OpenAI (GPT-4 Vision)",
  ANTHROPIC: "Anthropic (Claude Vision)",
  GOOGLE: "Google (Gemini Vision)",
};

export function UploadDropzone({ availableProviders }: Props) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [provider, setProvider] = useState(availableProviders[0] ?? "");
  const [context, setContext] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleFile(selected: File) {
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setError(null);
  }

  async function handleGenerate() {
    if (!file) return;
    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("image", file);
    formData.append("provider", provider);
    if (context) formData.append("context", context);

    const res = await fetch("/api/generate", { method: "POST", body: formData });

    if (!res.ok) {
      const body = await res.json().catch(() => null);
      setError(body?.error?.message ?? "No se pudo generar el copy. Intenta nuevamente.");
      setLoading(false);
      return;
    }

    const product = await res.json();
    setLoading(false);
    router.push(`/dashboard/products/${product.id}`);
    router.refresh();
  }

  if (availableProviders.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-ink-800/30 bg-paper-100 p-8 text-center text-sm text-ink-700">
        No hay ningún proveedor de IA configurado todavía. Agrega al menos una API key
        (OpenAI, Anthropic o Google) en las variables de entorno del proyecto.
      </div>
    );
  }

  return (
    <div className="rounded-md border border-ink-800/10 bg-white p-6">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const dropped = e.dataTransfer.files?.[0];
          if (dropped) handleFile(dropped);
        }}
        onClick={() => inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-sm border-2 border-dashed p-10 text-center transition-colors ${
          isDragging ? "border-signal bg-signal-soft/20" : "border-ink-800/20"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const selected = e.target.files?.[0];
            if (selected) handleFile(selected);
          }}
        />
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt="Vista previa" className="max-h-56 rounded-sm object-contain" />
        ) : (
          <>
            <p className="font-display text-lg text-ink-950">Arrastra la foto del producto aquí</p>
            <p className="text-sm text-ink-700">o haz clic para seleccionar un archivo</p>
          </>
        )}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm text-ink-900">Proveedor de IA</label>
          <select
            value={provider}
            onChange={(e) => setProvider(e.target.value)}
            className="w-full rounded-sm border border-ink-800/20 bg-white px-3 py-2 text-sm"
          >
            {availableProviders.map((p) => (
              <option key={p} value={p}>
                {PROVIDER_LABEL[p] ?? p}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm text-ink-900">Contexto de marca (opcional)</label>
          <input
            type="text"
            value={context}
            onChange={(e) => setContext(e.target.value)}
            placeholder="Ej. tono cercano, público joven"
            className="w-full rounded-sm border border-ink-800/20 bg-white px-3 py-2 text-sm"
          />
        </div>
      </div>

      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

      <button
        onClick={handleGenerate}
        disabled={!file || loading}
        className="mt-5 w-full rounded-sm bg-signal py-2.5 text-sm font-medium text-ink-950 hover:brightness-95 disabled:opacity-50"
      >
        {loading ? "Generando ficha con IA..." : "Generar título, descripción y categoría"}
      </button>
    </div>
  );
}
