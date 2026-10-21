/** @type {import("prettier").Config} */
const config = {
	useTabs: true,
	singleQuote: true,
	trailingComma: 'none',
	printWidth: 140,
	bracketSameLine: true,
	singleAttributePerLine: false,
	htmlWhitespaceSensitivity: 'ignore',
	plugins: ['prettier-plugin-svelte'],
	overrides: [
		{
			files: '*.svelte',
			options: { parser: 'svelte' }
		}
	]
};

export default config;
