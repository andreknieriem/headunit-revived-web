// @ts-check
import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

function readLatestChangelogVersion() {
	const changelog = fs.readFileSync(new URL('./src/content/docs/changelog.md', import.meta.url), 'utf8');
	const match = changelog.match(/^##\s+v\.?([0-9]+\.[0-9]+\.[0-9]+(?:-[A-Za-z0-9.]+)?)/m);
	return match ? `v${match[1]}` : '';
}

const latestVersion = readLatestChangelogVersion();

// https://astro.build/config
export default defineConfig({
	site: 'https://headunit.andrerinas.com',
	base: '/',
	integrations: [
		starlight({
			title: 'Open Headunit',
			description: 'Turn your Android device into a modern Android Auto Headunit.',
			head: latestVersion
				? [
						{
							tag: 'style',
							content: `:root { --app-version: "${latestVersion}"; }`,
						},
					]
				: [],
			logo: {
				src: './src/assets/logo.png',
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/andreknieriem/headunit-revived' },
			],
			components: {
				// We can override components here for custom landing page if needed
			},
			sidebar: [
				{
					label: 'Getting Started',
					items: [
						{ label: 'Introduction', slug: 'index' },
						{ label: 'About the Project', slug: 'about' },
						{ label: 'Setup Guide', slug: 'guides/setup' },
						{ label: 'Application Settings', slug: 'guides/settings' },
						{ label: 'FAQ', slug: 'guides/faq' },
						{ label: 'Troubleshooting', slug: 'guides/troubleshooting' },
					],
				},
				{
					label: 'Connection Methods',
					items: [
						{ label: 'Wired USB', slug: 'guides/wired' },
						{ label: 'Wireless Connection', slug: 'guides/wireless' },
						{ label: 'Apple CarPlay', slug: 'guides/carplay' },
						{ label: 'Intent (Power Users)', slug: 'guides/automation' },
					],
				},
				{
					label: 'Reference',
					items: [
						{ label: 'Hardware Compatibility', slug: 'reference/hardware' },
						{ label: 'Contributing Translations', slug: 'guides/translations' },
					],
				},
				{
					label: 'Changelog',
					slug: 'changelog',
				},
			],
			customCss: [
				'./src/styles/global.css',
			],
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});
