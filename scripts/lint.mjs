import { lint, readConfig } from 'markdownlint/promise'

const result = await lint({
  config: await readConfig('.markdownlint.json'),
  files: ['README.md'],
})

for (const [file, issues] of Object.entries(result)) {
  for (const {
    lineNumber,
    ruleNames,
    ruleDescription,
    errorDetail,
  } of issues) {
    console.error(
      `${file}:${lineNumber} ${ruleNames[0]} ${ruleDescription}`,
      errorDetail ?? ''
    )
    process.exitCode = 1
  }
}
