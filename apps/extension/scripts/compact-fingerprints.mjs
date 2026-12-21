// SPDX-License-Identifier: MIT
import { readFileSync } from 'node:fs'

const OPTIONAL_FIELDS = [
  'scripts',
  'html',
  'headers',
  'cookies',
  'meta',
  'js',
  'dom',
  'css',
  'url',
  'implies',
  'excludes',
  'description',
]

function isSimpleExistsDom(dom) {
  if (!dom || Array.isArray(dom) || typeof dom !== 'object') return false
  const entries = Object.entries(dom)
  if (entries.length === 0) return false
  return entries.every(
    ([, rule]) =>
      rule && typeof rule === 'object' && Object.keys(rule).length === 1 && rule.exists === '',
  )
}

function defaultIconFor(name) {
  return (
    name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '') + '.svg'
  )
}

/**
 * Losslessly packs a CategoryFingerprintFile into compact positional tuples for bundling.
 */
export function packCategoryFile(file) {
  const cat = file.category
  const rows = file.technologies.map((tech) => {
    const cats = tech.categories.length === 1 && tech.categories[0] === cat ? 0 : tech.categories
    const site = tech.website.startsWith('https://') ? tech.website.slice(8) : tech.website
    const icon =
      tech.icon === defaultIconFor(tech.name)
        ? 0
        : tech.icon.endsWith('.svg')
          ? tech.icon.slice(0, -4)
          : `=${tech.icon}`

    const tuple = [tech.name, cats, site, icon]
    for (const key of OPTIONAL_FIELDS) {
      let val = tech[key]
      if (val !== undefined && key === 'dom' && isSimpleExistsDom(val)) {
        val = { $: Object.keys(val) }
      }
      tuple.push(val === undefined ? 0 : val)
    }
    while (tuple.length > 4 && tuple[tuple.length - 1] === 0) {
      tuple.pop()
    }
    return tuple
  })
  return { v: file.version, c: cat, r: rows }
}

/**
 * Runtime unpacker — mirrors the exact helper inlined into the bundled background script.
 */
export function unpackCategoryFile(packed) {
  const { v, c, r } = packed
  const technologies = r.map((row) => {
    const name = row[0]
    const cats = row[1] === 0 ? [c] : row[1]
    const rawSite = row[2]
    const website = rawSite.startsWith('http://') ? rawSite : `https://${rawSite}`
    const rawIcon = row[3]
    const icon =
      rawIcon === 0
        ? `${name
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '')}.svg`
        : rawIcon.startsWith('=')
          ? rawIcon.slice(1)
          : `${rawIcon}.svg`

    const tech = { name, categories: cats, website, icon }
    for (let i = 0; i < OPTIONAL_FIELDS.length; i += 1) {
      const val = row[4 + i]
      if (val === undefined || val === 0) continue
      const key = OPTIONAL_FIELDS[i]
      if (
        key === 'dom' &&
        val &&
        typeof val === 'object' &&
        !Array.isArray(val) &&
        Array.isArray(val.$)
      ) {
        const domObj = {}
        for (const sel of val.$) domObj[sel] = { exists: '' }
        tech.dom = domObj
      } else {
        tech[key] = val
      }
    }
    return tech
  })
  return { version: v, category: c, technologies }
}

const VIRTUAL_UNPACK_ID = '\0revert247-fp-unpack'
const VIRTUAL_DATA_PREFIX = '\0revert247-fp-data:'
const FP_DATA_RE = /[/\\]packages[/\\]fingerprints[/\\]data[/\\][^/\\]+\.json$/

/**
 * Vite plugin that losslessly compacts `packages/fingerprints/data/*.json` modules during
 * MV3 background bundling to reduce script parse size and stay well within bundle budgets.
 */
export function compactFingerprintsPlugin() {
  return {
    name: 'revert247-compact-fingerprints',
    enforce: 'pre',
    async resolveId(source, importer) {
      if (source === VIRTUAL_UNPACK_ID) return VIRTUAL_UNPACK_ID
      if (!source.endsWith('.json') || !importer) return null
      const resolved = await this.resolve(source, importer, { skipSelf: true })
      if (resolved && FP_DATA_RE.test(resolved.id)) {
        return `${VIRTUAL_DATA_PREFIX}${resolved.id}.js`
      }
      return null
    },
    load(id) {
      if (id === VIRTUAL_UNPACK_ID) {
        return `const K=${JSON.stringify(OPTIONAL_FIELDS)};export function u(v,c,r){return{version:v,category:c,technologies:r.map(t=>{const n=t[0],s=t[2],i=t[3],o={name:n,categories:t[1]===0?[c]:t[1],website:s.startsWith("http://")?s:"https://"+s,icon:i===0?n.trim().toLowerCase().replace(/[^a-z0-9]+/g,"")+".svg":i.startsWith("=")?i.slice(1):i+".svg"};for(let k=0;k<K.length;k++){const x=t[4+k];if(x===void 0||x===0)continue;if(K[k]==="dom"&&x&&typeof x==="object"&&!Array.isArray(x)&&Array.isArray(x.$)){const d={};for(const q of x.$)d[q]={exists:""};o.dom=d}else o[K[k]]=x}return o})}}`
      }
      if (!id.startsWith(VIRTUAL_DATA_PREFIX)) return null
      const filePath = id.slice(VIRTUAL_DATA_PREFIX.length, -3)
      const parsed = JSON.parse(readFileSync(filePath, 'utf-8'))
      const packed = packCategoryFile(parsed)
      return `import { u } from ${JSON.stringify(VIRTUAL_UNPACK_ID)};\nexport default u(${JSON.stringify(packed.v)},${JSON.stringify(packed.c)},${JSON.stringify(packed.r)});\n`
    },
  }
}
