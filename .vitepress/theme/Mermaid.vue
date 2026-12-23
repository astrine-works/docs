<script setup>
import { useData } from 'vitepress';
import { onMounted, ref, useId, watch } from 'vue';

const props = defineProps({ code: String });
const { isDark } = useData();
const id = `mermaid-${useId()}`;
const svg = ref('');

async function draw() {
	// imported here so only pages with a diagram download it
	const { default: mermaid } = await import('mermaid');
	const fontFamily = getComputedStyle(document.body).fontFamily;
	// text is measured while drawing, so the font has to be there first
	await document.fonts.ready;
	mermaid.initialize({ startOnLoad: false, theme: isDark.value ? 'dark' : 'neutral', fontFamily });
	svg.value = (await mermaid.render(id, decodeURIComponent(props.code))).svg;
}

onMounted(draw);
watch(isDark, draw);
</script>

<template>
	<div v-if="svg" class="mermaid-diagram" v-html="svg" />
	<pre v-else class="mermaid-diagram">{{ decodeURIComponent(code) }}</pre>
</template>
