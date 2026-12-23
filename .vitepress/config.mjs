import { slug } from 'github-slugger';
import { defineConfig } from 'vitepress';

const pages = (base, list) => list.map(([text, page]) => ({ text, link: `/${base}/${page}` }));

export default defineConfig({
	title: 'astrine docs',
	description: 'Documentation for dynamo and abhi.',
	cleanUrls: true,
	srcExclude: ['README.md', 'pages/**'],
	head: [['link', { rel: 'icon', type: 'image/png', href: '/icon-32.png' }]],
	sitemap: { hostname: 'https://docs.astrine.works' },
	// the docs are written for GitHub, so #anchors have to be slugged its way
	markdown: {
		anchor: { slugify: slug },
		// ```mermaid fences become diagrams, as they do on GitHub
		config: (md) => {
			const fence = md.renderer.rules.fence;
			md.renderer.rules.fence = (tokens, i, ...rest) =>
				tokens[i].info.trim() === 'mermaid'
					? `<Mermaid code="${encodeURIComponent(tokens[i].content)}" />`
					: fence(tokens, i, ...rest);
		},
	},
	themeConfig: {
		logo: '/astrine-mark.png',
		outline: [2, 3],
		search: { provider: 'local' },
		nav: [
			{ text: 'dynamo', link: '/dynamo/', activeMatch: '^/dynamo/' },
			{ text: 'abhi', link: '/abhi/', activeMatch: '^/abhi/' },
			{ text: 'astrine.works', link: 'https://astrine.works' },
		],
		sidebar: {
			'/dynamo/': [
				{
					text: 'dynamo',
					items: pages('dynamo', [
						['Overview', ''],
						['Getting started', 'getting-started'],
						['Page API', 'page-api'],
						['Server', 'server'],
						['Transports', 'transports'],
						['Deployment', 'deployment'],
						['Troubleshooting', 'troubleshooting'],
						['How it works', 'how-it-works'],
					]),
				},
			],
			'/abhi/': [
				{
					text: 'abhi',
					items: pages('abhi', [
						['Overview', ''],
						['Guide', 'guide'],
						['Configuration', 'configuration'],
						['Reference', 'reference'],
						['Hosting', 'hosting'],
					]),
				},
			],
		},
		socialLinks: [{ icon: 'github', link: 'https://github.com/astrine-works' }],
		editLink: {
			text: 'Edit this page on GitHub',
			pattern: ({ filePath }) => {
				const [project, ...rest] = filePath.split('/');
				const file = rest.join('/');
				const repo = 'https://github.com/astrine-works';
				if (!file) return `${repo}/docs/edit/main/${filePath}`;
				if (filePath === 'abhi/index.md') return `${repo}/docs/edit/main/pages/abhi.md`;
				return `${repo}/${project}/edit/master/docs/${file === 'index.md' ? 'README.md' : file}`;
			},
		},
	},
});
