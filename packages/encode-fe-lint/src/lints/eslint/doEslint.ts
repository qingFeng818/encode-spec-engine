import { ESLint } from 'eslint';
import fg from 'fast-glob';
import { extname } from 'path';
import type { Config, PKG, ScanOptions } from '../../types.ts';
import {
  ESLINT_FILE_EXT,
  ESLINT_IGNORE_PATTERN,
} from '../../utils/constants.ts';
import { formatESLintResults } from './formatESLintResults.ts';
import { getESLintConfig } from './getESLintConfig.ts';

export interface DoESLintOptions extends ScanOptions {
  pkg: PKG;
  config?: Config;
}

export async function doESLint(options: DoESLintOptions) {
  let files: string[];
  if (options.files) {
    files = options.files.filter((name) =>
      ESLINT_FILE_EXT.includes(extname(name))
    );
  } else {
    files = await fg(
      `**/*.{${ESLINT_FILE_EXT.map((t) => t.replace(/^\./, '')).join(',')}}`,
      {
        cwd: options.cwd,
        ignore: ESLINT_IGNORE_PATTERN,
      }
    );
  }
  if (files.length === 0) {
    return [];
  }
  const eslint = new ESLint(
    getESLintConfig(options, options.pkg, options.config)
  );
  const reports = await eslint.lintFiles(files);
  eslint.getRulesMetaForResults(reports);
  if (options.fix) await ESLint.outputFixes(reports);
  return formatESLintResults(reports, options.quiet, eslint);
}
