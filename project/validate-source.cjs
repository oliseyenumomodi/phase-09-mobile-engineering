const ts = require('/opt/nvm/versions/node/v22.16.0/lib/node_modules/typescript/lib/typescript.js')
const fs = require('fs')
let failed = false

for (const file of process.argv.slice(2)) {
  const source = fs.readFileSync(file, 'utf8')
  const options = {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
  }
  if (file.endsWith('.tsx')) options.jsx = ts.JsxEmit.ReactJSX

  const result = ts.transpileModule(source, {
    compilerOptions: options,
    fileName: file,
    reportDiagnostics: true,
  })

  const errors = (result.diagnostics || []).filter(
    (diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error
  )

  if (errors.length) {
    failed = true
    console.error(file)
    for (const error of errors) {
      console.error(ts.flattenDiagnosticMessageText(error.messageText, '\n'))
    }
  } else {
    console.log(`PASS ${file}`)
  }
}
process.exit(failed ? 1 : 0)
