"use client"

import { useState } from "react"
import { ThemeToggle } from "@/components/theme-toggle"
import type { StackType, PackageManager, Library } from "@/data/libraries"
import {
  libraries,
  getLibrariesForStack,
  getMonorepoTarget,
  generateCommands,
  generateAIPrompt,
} from "@/data/libraries"

const CATEGORY_LABELS: Record<string, string> = {
  ui: "Interface & Componentes",
  forms: "Formulários",
  validation: "Validação",
  state: "Estado & Cache",
  orm: "ORM & Banco de Dados",
  auth: "Autenticação",
  api: "API Layer",
}

const CATEGORY_ORDER = [
  "ui",
  "forms",
  "validation",
  "state",
  "orm",
  "auth",
  "api",
]

const STACK_OPTIONS: {
  value: StackType
  label: string
  subtitle: string
  description: string
}[] = [
  {
    value: "frontend",
    label: "Front-end",
    subtitle: "React · Tailwind · Estado",
    description:
      "Interfaces React, componentes UI, gerenciamento de estado e comunicação com APIs externas.",
  },
  {
    value: "backend",
    label: "Back-end",
    subtitle: "API · Banco · Auth",
    description:
      "APIs REST ou type-safe, ORM, banco de dados e autenticação de usuários.",
  },
  {
    value: "fullstack",
    label: "Full-Stack",
    subtitle: "Front + Back · End-to-end",
    description:
      "Aplicação completa com UI, API, banco de dados e type-safety de ponta a ponta.",
  },
  {
    value: "monorepo",
    label: "Monorepo",
    subtitle: "apps/web · apps/api · Shared",
    description:
      "Repositório único com pasta apps/web (Next.js) e apps/api (servidor separado) compartilhando tipos e schemas.",
  },
]

const STACK_LABELS: Record<StackType, string> = {
  frontend: "Front-end",
  backend: "Back-end",
  fullstack: "Full-Stack",
  monorepo: "Monorepo",
}

const PM_OPTIONS: PackageManager[] = ["bun", "pnpm", "npm", "yarn"]

const STEP_LABELS = ["Stack", "Package Manager", "Bibliotecas", "Resultado"]

function CheckIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
      <path
        d="M1.5 5L4 7.5L8.5 2.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ExternalLinkIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
      <path
        d="M2 8L8 2M8 2H4M8 2V6"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CopyButton({
  text,
  id,
  copied,
  onCopy,
}: {
  text: string
  id: string
  copied: string | null
  onCopy: (text: string, id: string) => void
}) {
  return (
    <button
      onClick={() => onCopy(text, id)}
      className="text-xs font-medium text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors"
    >
      {copied === id ? "Copiado!" : "Copiar"}
    </button>
  )
}

export default function Page() {
  const [step, setStep] = useState(1)
  const [stack, setStack] = useState<StackType | null>(null)
  const [pm, setPm] = useState<PackageManager>("bun")
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [copied, setCopied] = useState<string | null>(null)

  const filteredLibs = stack ? getLibrariesForStack(stack) : []

  const grouped = CATEGORY_ORDER.reduce<Record<string, Library[]>>(
    (acc, cat) => {
      const libs = filteredLibs.filter((l) => l.category === cat)
      if (libs.length > 0) acc[cat] = libs
      return acc
    },
    {}
  )

  const selectedLibs = libraries.filter((l) => selectedIds.has(l.id))
  const commands = stack ? generateCommands(selectedLibs, pm, stack) : []
  const prompt = stack ? generateAIPrompt(stack, selectedLibs, pm) : ""

  function toggleLib(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  async function copy(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      setTimeout(() => setCopied(null), 2000)
    } catch {
      // clipboard unavailable
    }
  }

  function reset() {
    setStep(1)
    setStack(null)
    setPm("bun")
    setSelectedIds(new Set())
  }

  return (
    <div className="min-h-full bg-zinc-50 dark:bg-zinc-950 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="relative text-center mb-10">
          <div className="absolute right-0 top-0">
            <ThemeToggle />
          </div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
            Template Generator
          </h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Configure sua stack e gere os comandos de instalação e o prompt
            para sua IA
          </p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-center mb-10">
          {STEP_LABELS.map((label, i) => {
            const s = i + 1
            const isActive = step === s
            const isDone = step > s
            return (
              <div key={s} className="flex items-center">
                <div className="flex flex-col items-center gap-1">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-zinc-900 dark:bg-zinc-50 text-zinc-50 dark:text-zinc-900"
                        : isDone
                          ? "bg-zinc-300 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300"
                          : "border border-zinc-200 dark:border-zinc-700 text-zinc-400"
                    }`}
                  >
                    {s}
                  </div>
                  <span
                    className={`text-xs hidden sm:block ${
                      isActive
                        ? "text-zinc-700 dark:text-zinc-300 font-medium"
                        : "text-zinc-400"
                    }`}
                  >
                    {label}
                  </span>
                </div>
                {i < STEP_LABELS.length - 1 && (
                  <div
                    className={`w-10 sm:w-16 h-px mx-2 mb-4 ${
                      isDone
                        ? "bg-zinc-400 dark:bg-zinc-600"
                        : "bg-zinc-200 dark:bg-zinc-800"
                    }`}
                  />
                )}
              </div>
            )
          })}
        </div>

        {/* Step 1: Stack */}
        {step === 1 && (
          <div>
            <h2 className="text-base font-semibold text-zinc-800 dark:text-zinc-200 mb-4">
              Qual é o tipo da sua aplicação?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {STACK_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => {
                    setStack(opt.value)
                    setSelectedIds(new Set())
                    setStep(2)
                  }}
                  className="text-left p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors group"
                >
                  <div className="font-semibold text-zinc-900 dark:text-zinc-50 mb-0.5">
                    {opt.label}
                  </div>
                  <div className="text-xs text-zinc-400 mb-3">
                    {opt.subtitle}
                  </div>
                  <div className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {opt.description}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Package Manager */}
        {step === 2 && (
          <div>
            <h2 className="text-base font-semibold text-zinc-800 dark:text-zinc-200 mb-4">
              Qual gerenciador de pacotes você usa?
            </h2>
            <div className="flex gap-3 flex-wrap mb-8">
              {PM_OPTIONS.map((p) => (
                <button
                  key={p}
                  onClick={() => setPm(p)}
                  className={`px-5 py-2 rounded-full border text-sm font-medium transition-colors ${
                    pm === p
                      ? "border-zinc-900 dark:border-zinc-100 bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-900"
                      : "border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 dark:hover:border-zinc-500 bg-white dark:bg-zinc-900"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <div className="flex justify-between items-center">
              <button
                onClick={() => setStep(1)}
                className="text-sm text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors"
              >
                Voltar
              </button>
              <button
                onClick={() => setStep(3)}
                className="px-5 py-2 rounded-lg bg-zinc-900 dark:bg-zinc-50 text-zinc-50 dark:text-zinc-900 text-sm font-medium hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors"
              >
                Continuar
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Libraries */}
        {step === 3 && (
          <div>
            <div className="flex items-baseline justify-between mb-5">
              <h2 className="text-base font-semibold text-zinc-800 dark:text-zinc-200">
                Quais bibliotecas você vai usar?
              </h2>
              <span className="text-sm text-zinc-400">
                {selectedIds.size} selecionada
                {selectedIds.size !== 1 ? "s" : ""}
              </span>
            </div>

            <div className="space-y-8 mb-8">
              {Object.entries(grouped).map(([cat, libs]) => (
                <div key={cat}>
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-3">
                    {CATEGORY_LABELS[cat] ?? cat}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {libs.map((lib) => {
                      const isSelected = selectedIds.has(lib.id)
                      const target =
                        stack === "monorepo" ? getMonorepoTarget(lib) : null
                      return (
                        <div
                          key={lib.id}
                          role="checkbox"
                          aria-checked={isSelected}
                          tabIndex={0}
                          onClick={() => toggleLib(lib.id)}
                          onKeyDown={(e) =>
                            (e.key === " " || e.key === "Enter") &&
                            toggleLib(lib.id)
                          }
                          className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                            isSelected
                              ? "border-zinc-900 dark:border-zinc-100 bg-zinc-900/[.04] dark:bg-zinc-100/[.04]"
                              : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-700"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="font-semibold text-sm text-zinc-900 dark:text-zinc-50 leading-tight">
                                {lib.name}
                              </span>
                              {target && (
                                <span
                                  className={`flex-shrink-0 text-[10px] font-medium px-1.5 py-0.5 rounded ${
                                    target === "web"
                                      ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                                      : "bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400"
                                  }`}
                                >
                                  {target === "web" ? "apps/web" : "apps/api"}
                                </span>
                              )}
                            </div>
                            <div
                              className={`mt-0.5 w-4 h-4 rounded border flex-shrink-0 flex items-center justify-center transition-colors ${
                                isSelected
                                  ? "border-zinc-900 dark:border-zinc-100 bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-900"
                                  : "border-zinc-300 dark:border-zinc-600"
                              }`}
                            >
                              {isSelected && <CheckIcon />}
                            </div>
                          </div>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-3 leading-relaxed">
                            {lib.description}
                          </p>
                          <ul className="space-y-1 mb-3">
                            {lib.features.map((f) => (
                              <li
                                key={f}
                                className="text-xs text-zinc-500 dark:text-zinc-400 flex gap-1.5 items-start"
                              >
                                <span className="text-zinc-300 dark:text-zinc-600 mt-0.5 flex-shrink-0">
                                  —
                                </span>
                                {f}
                              </li>
                            ))}
                          </ul>
                          <a
                            href={lib.docsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-[11px] text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
                          >
                            Documentação
                            <ExternalLinkIcon />
                          </a>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center">
              <button
                onClick={() => setStep(2)}
                className="text-sm text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors"
              >
                Voltar
              </button>
              <button
                onClick={() => setStep(4)}
                className="px-5 py-2 rounded-lg bg-zinc-900 dark:bg-zinc-50 text-zinc-50 dark:text-zinc-900 text-sm font-medium hover:bg-zinc-700 dark:hover:bg-zinc-200 transition-colors"
              >
                {selectedIds.size > 0
                  ? `Ver resultado (${selectedIds.size})`
                  : "Ver resultado"}
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Output */}
        {step === 4 && (
          <div>
            <h2 className="text-base font-semibold text-zinc-800 dark:text-zinc-200 mb-6">
              Pronto — copie os comandos e o prompt.
            </h2>

            {/* Summary */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-medium text-zinc-600 dark:text-zinc-300">
                {stack ? STACK_LABELS[stack] : ""}
              </span>
              <span className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-medium text-zinc-600 dark:text-zinc-300">
                {pm}
              </span>
              {selectedLibs.map((lib) => (
                <span
                  key={lib.id}
                  className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-xs font-medium text-zinc-600 dark:text-zinc-300"
                >
                  {lib.name}
                </span>
              ))}
            </div>

            {/* Commands */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                  Comandos de instalação
                </h3>
                {commands.length > 0 && (
                  <CopyButton
                    text={commands.join("\n")}
                    id="commands"
                    copied={copied}
                    onCopy={copy}
                  />
                )}
              </div>

              {commands.length > 0 ? (
                <div className="rounded-xl bg-zinc-900 dark:bg-zinc-950 border border-zinc-800 dark:border-zinc-800 p-4 overflow-x-auto">
                  <div className="font-mono text-sm space-y-1.5">
                    {commands.map((cmd, i) => (
                      <div key={i} className="flex gap-2">
                        <span className="text-zinc-600 select-none flex-shrink-0">
                          $
                        </span>
                        <span className="text-zinc-200">{cmd}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4 text-sm text-zinc-400 bg-white dark:bg-zinc-900">
                  Nenhuma biblioteca selecionada — nenhum comando necessário.
                </div>
              )}
            </div>

            {/* AI Prompt */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                  Prompt para IA
                </h3>
                <CopyButton
                  text={prompt}
                  id="prompt"
                  copied={copied}
                  onCopy={copy}
                />
              </div>
              <textarea
                readOnly
                value={prompt}
                rows={20}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-3 text-xs text-zinc-600 dark:text-zinc-400 font-mono leading-relaxed resize-none focus:outline-none"
              />
            </div>

            <button
              onClick={reset}
              className="text-sm text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors"
            >
              Começar de novo
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
