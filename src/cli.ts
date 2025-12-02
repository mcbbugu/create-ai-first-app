#!/usr/bin/env node

import * as fs from 'fs'
import * as path from 'path'
import prompts from 'prompts'
import chalk from 'chalk'

const TEMPLATE_DIR = path.join(__dirname, '../templates/nextjs')

async function main() {
  console.log(chalk.blue.bold('\n🚀 Create AI-First App\n'))

  const args = process.argv.slice(2)
  let projectName = args[0]

  if (!projectName) {
    const response = await prompts({
      type: 'text',
      name: 'projectName',
      message: '项目名称:',
      initial: 'my-app'
    })
    projectName = response.projectName
  }

  if (!projectName) {
    console.log(chalk.red('✘ 需要项目名称'))
    process.exit(1)
  }

  const targetDir = path.join(process.cwd(), projectName)

  if (fs.existsSync(targetDir)) {
    console.log(chalk.red(`✘ 目录已存在: ${projectName}`))
    process.exit(1)
  }

  console.log(chalk.green(`\n✓ 创建项目: ${projectName}`))
  
  copyTemplate(TEMPLATE_DIR, targetDir)
  
  const pkgPath = path.join(targetDir, 'package.json')
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'))
  pkg.name = projectName
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2))

  console.log(chalk.green('✓ 项目创建成功!\n'))
  console.log(chalk.cyan('下一步:'))
  console.log(chalk.white(`  cd ${projectName}`))
  console.log(chalk.white('  npm install'))
  console.log(chalk.white('  npm run dev\n'))
}

function copyTemplate(src: string, dest: string) {
  if (!fs.existsSync(src)) {
    throw new Error(`模板目录不存在: ${src}`)
  }

  fs.mkdirSync(dest, { recursive: true })

  const files = fs.readdirSync(src)

  for (const file of files) {
    const srcPath = path.join(src, file)
    const destPath = path.join(dest, file)
    const stat = fs.statSync(srcPath)

    if (stat.isDirectory()) {
      copyTemplate(srcPath, destPath)
    } else {
      fs.copyFileSync(srcPath, destPath)
    }
  }
}

main().catch((err) => {
  console.error(chalk.red('✘ 错误:'), err)
  process.exit(1)
})

