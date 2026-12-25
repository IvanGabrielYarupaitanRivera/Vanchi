<script lang="ts">
	import './layout.css';
	import { PUBLIC_CONVEX_URL } from '$env/static/public';
	import interFont from '$lib/assets/fonts/inter-latin.woff2';
	import manropeFont from '$lib/assets/fonts/manrope-latin.woff2';
	import { setupConvex } from 'convex-svelte';

	let { children } = $props();

	setupConvex(PUBLIC_CONVEX_URL);
</script>

<svelte:head>
	<link rel="preload" href={manropeFont} as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="preload" href={interFont} as="font" type="font/woff2" crossorigin="anonymous" />

	<!-- Verification Bing Webmaster -->
	<meta name="msvalidate.01" content="212B24E9157CE54B8F464CB7B221FC64" />
</svelte:head>

{@render children()}
