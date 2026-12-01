// Confere o formato de cada item do novidades.mdx (seção 9 do guia de escrita): título curto e uma frase
// curta, seguida de "[Saiba mais](/docs/...)" quando houver página. O detalhe fica na página da central.
// Uso: bun scripts/check-novidades.ts
import { encerrar, existe, ler, type Falha } from './lib'

const ARQUIVO = 'novidades.mdx'
const MAX_PALAVRAS_TITULO = 10
const MAX_PALAVRAS_TEXTO = 30
const SAIBA_MAIS = /\s*\[Saiba mais\]\((\/docs\/[^)\s]+)\)$/

const falhas: Falha[] = []
const palavras = (texto: string) => texto.split(/\s+/).filter((palavra) => /[\p{L}\p{N}]/u.test(palavra)).length
// Texto sem marcação: negrito, código e links viram só o texto visível.
const visivel = (texto: string) =>
  texto
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*`]/g, '')
    .trim()

let itens = 0
if (existe(ARQUIVO)) {
  const texto = ler(ARQUIVO)
  const updates = [...texto.matchAll(/<Update\b[^>]*>([\s\S]*?)<\/Update>/g)]
  for (const update of updates) {
    const linhaInicial = texto.slice(0, update.index).split('\n').length
    const label = /label="([^"]*)"/.exec(update[0])?.[1] ?? `linha ${linhaInicial}`
    const blocos = update[1].split(/^\s*### /m).slice(1)
    if (!blocos.length) falhas.push({ arquivo: ARQUIVO, mensagem: `${label}: o <Update> não tem nenhum item (### título)` })
    for (const bloco of blocos) {
      itens++
      const [tituloBruto, ...resto] = bloco.split('\n')
      const titulo = tituloBruto.trim()
      const corpo = resto.join('\n').trim()
      const onde = `${label}, "${titulo}"`
      if (palavras(visivel(titulo)) > MAX_PALAVRAS_TITULO)
        falhas.push({ arquivo: ARQUIVO, mensagem: `${onde}: título com mais de ${MAX_PALAVRAS_TITULO} palavras` })
      if (!corpo) {
        falhas.push({ arquivo: ARQUIVO, mensagem: `${onde}: item sem texto` })
        continue
      }
      if (/\n\s*\n/.test(corpo) || /^\s*([-*]|\d+\.)\s/m.test(corpo) || /<[A-Z]/.test(corpo))
        falhas.push({ arquivo: ARQUIVO, mensagem: `${onde}: use um parágrafo só, sem lista nem componente` })
      const frase = corpo.replace(SAIBA_MAIS, '').replace(/\s+/g, ' ')
      if (/\]\(/.test(frase)) falhas.push({ arquivo: ARQUIVO, mensagem: `${onde}: o único link é o "[Saiba mais](/docs/...)" no fim` })
      const limpa = visivel(frase)
      const n = palavras(limpa)
      if (n > MAX_PALAVRAS_TEXTO) falhas.push({ arquivo: ARQUIVO, mensagem: `${onde}: ${n} palavras; o limite é ${MAX_PALAVRAS_TEXTO}` })
      if ((limpa.match(/[.!?](?=\s|$)/g) ?? []).length > 1) falhas.push({ arquivo: ARQUIVO, mensagem: `${onde}: escreva uma frase só` })
    }
  }
}

encerrar(`novidades (${itens} itens)`, falhas)
