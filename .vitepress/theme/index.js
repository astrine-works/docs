// the default theme minus its bundled Inter: the site uses astrine.works' font
import DefaultTheme from 'vitepress/theme-without-fonts';
import Mermaid from './Mermaid.vue';
import './style.css';

export default {
	extends: DefaultTheme,
	enhanceApp: ({ app }) => app.component('Mermaid', Mermaid),
};
