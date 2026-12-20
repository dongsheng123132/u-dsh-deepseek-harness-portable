import test from 'node:test'
import assert from 'node:assert/strict'
import YAML from 'yaml'
import { appendWalletPluginToBundlePatch, WALLET_PLUGIN_ID } from '../scripts/lib/wallet-plugin-patch.mjs'

const PLUGIN = '@u-dsh/dsh-client-ui-xiapan-wallet'

// 0.2.0-rc.2 形态：文件以顶格 `- insert:` 的缩进列表收尾。
const RC2_STYLE = [
  '# bundle patch',
  '- id: system-prompt',
  '  config:',
  '    personaPrefix: hi',
  '',
  '- insert:',
  '    - id: shared-texture',
  "      name: '@deepseek-ai/dsh-shared-texture'",
  '',
].join('\n')

// 0.3.0-rc.4 形态：insert 块后面还有顶格覆盖行。
const RC4_STYLE = [
  '# bundle patch',
  '- id: system-prompt',
  '  config:',
  '    personaPrefix: hi',
  '',
  '- insert:',
  '    - id: shared-texture',
  "      name: '@deepseek-ai/dsh-shared-texture'",
  '',
  '    - id: workspace',
  "      name: '@deepseek-ai/dsh-workspace'",
  '',
  '- id: agent-preset-registry',
  '  disabled: false',
  '  config:',
  '    default: standard',
  '',
].join('\n')

/** 把 patch 文件按顶层 YAML 文档解析成对象数组。 */
function parsePatch(text) {
  const doc = YAML.parseDocument(text)
  assert.deepEqual(doc.errors.map((e) => e.message), [])
  return doc.toJS()
}

function walletRows(patch) {
  return patch.filter((op) => Array.isArray(op.insert)).flatMap((op) => op.insert)
    .filter((entry) => entry && entry.id === WALLET_PLUGIN_ID)
}

test('0.2 布局（insert 在文末）仍追加进同一 insert 列表', () => {
  const patch = parsePatch(appendWalletPluginToBundlePatch(RC2_STYLE, PLUGIN))
  const inserts = patch.filter((op) => Array.isArray(op.insert))
  assert.equal(inserts.length, 1)
  assert.deepEqual(inserts[0].insert.map((r) => r.id), ['shared-texture', WALLET_PLUGIN_ID])
  assert.equal(walletRows(patch).length, 1)
  assert.equal(walletRows(patch)[0].name, PLUGIN)
})

test('0.3 布局（insert 后面还有顶层覆盖行）不弄坏 YAML，钱包行落在 insert 块内', () => {
  const patch = parsePatch(appendWalletPluginToBundlePatch(RC4_STYLE, PLUGIN))
  // 顶层覆盖行保持原样可解析
  assert.deepEqual(patch.find((op) => op.id === 'agent-preset-registry'), {
    id: 'agent-preset-registry', disabled: false, config: { default: 'standard' },
  })
  const inserts = patch.filter((op) => Array.isArray(op.insert))
  assert.equal(inserts.length, 1, '不应多出第二个 insert op')
  assert.deepEqual(inserts[0].insert.map((r) => r.id), ['shared-texture', 'workspace', WALLET_PLUGIN_ID])
  assert.equal(walletRows(patch).length, 1)
  assert.equal(walletRows(patch)[0].name, PLUGIN)
})

test('幂等：重复调用返回原文', () => {
  const once = appendWalletPluginToBundlePatch(RC4_STYLE, PLUGIN)
  assert.equal(appendWalletPluginToBundlePatch(once, PLUGIN), once)
})

test('没有 insert 块时新建一个顶层 insert op（仍是合法 YAML）', () => {
  const patch = parsePatch(appendWalletPluginToBundlePatch('- id: agent-preset-registry\n  config:\n    default: standard\n', PLUGIN))
  assert.equal(patch[0].id, 'agent-preset-registry')
  assert.deepEqual(patch[1].insert, [{ id: WALLET_PLUGIN_ID, name: PLUGIN }])
})

test('CRLF 换行的 patch 文件也认得出 - insert: 块（不会误新建第二个 insert op）', () => {
  const out = appendWalletPluginToBundlePatch(RC4_STYLE.replaceAll('\n', '\r\n'), PLUGIN)
  const patch = parsePatch(out)
  const inserts = patch.filter((op) => Array.isArray(op.insert))
  assert.equal(inserts.length, 1)
  assert.deepEqual(inserts[0].insert.map((r) => r.id), ['shared-texture', 'workspace', WALLET_PLUGIN_ID])
  assert.deepEqual(patch.find((op) => op.id === 'agent-preset-registry'), {
    id: 'agent-preset-registry', disabled: false, config: { default: 'standard' },
  })
})
