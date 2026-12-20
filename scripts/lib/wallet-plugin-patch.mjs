/**
 * 往 dsh-web-app 自带的 cordis.patch.yml 的「第一个顶层 - insert: 列表」里追加钱包插件行。
 *
 * 为什么不能直接 append 到文件末尾：0.2.0-rc.2 的 cordis.patch.yml 以 insert 列表结尾，
 * 追加 4 空格行刚好还在列表里；0.3.0-rc.4 起文件末尾改成了顶层 `- id: ...` 覆盖行，
 * 再追加 4 空格行会把 YAML 弄坏（`default: standard` 下挂出一个 block sequence 作 key），
 * 整张 WebUI 直接白屏。这里按缩进找到第一个 insert 块的结尾，在块内、块尾插入。
 *
 * 幂等：已经含 xiapan-wallet 的文本原样返回。
 * 两代布局都兼容：insert 块在文件末尾（旧）或后面还有顶层行（新）。
 */
export const WALLET_PLUGIN_ID = 'xiapan-wallet'

export function appendWalletPluginToBundlePatch(source, pluginName, { comment = 'U-DSH：虾盘云设备钱包（余额 / 一键充值），挂在左下角' } = {}) {
  if (source.includes(WALLET_PLUGIN_ID)) return source
  // npm 包里的 YAML 是 LF，但别假设：Windows 侧工具改写成 CRLF 时也要能认出来
  // （Neon 复核指出 line === '- insert:' 会被行尾 \r 卡住）。
  const eol = source.includes('\r\n') ? '\r\n' : '\n'
  const lines = source.split(/\r?\n/)
  const start = lines.findIndex((line) => line.trimEnd() === '- insert:')
  const row = [
    `    # ${comment}`,
    `    - id: ${WALLET_PLUGIN_ID}`,
    `      name: '${pluginName}'`,
  ]
  if (start === -1) {
    const trimmed = source.replace(/\s*$/, '')
    return `${trimmed}${eol}${eol}- insert:${eol}${row.join(eol)}${eol}`
  }
  // 顶层 `- insert:` 之后，第一条顶格（非缩进、非空行）的行就是下一个 patch op（或文件尾）。
  let end = start + 1
  while (end < lines.length) {
    const line = lines[end]
    if (line.trim() === '') {
      // 空行后面如果还是缩进内容，说明空行在 insert 块内部；否则块到此结束。
      let next = end + 1
      while (next < lines.length && lines[next].trim() === '') next += 1
      if (next < lines.length && /^\s/.test(lines[next])) { end = next; continue }
      break
    }
    if (/^\s/.test(line)) { end += 1; continue }
    break
  }
  lines.splice(end, 0, ...row)
  return lines.join(eol)
}
