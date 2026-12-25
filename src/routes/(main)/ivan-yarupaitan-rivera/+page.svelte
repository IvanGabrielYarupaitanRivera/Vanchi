<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import Profile from '$lib/components/ivan-yarupaitan-rivera/Profile.svelte';
	import Work from '$lib/components/ivan-yarupaitan-rivera/Work.svelte';
	import Path from '$lib/components/ivan-yarupaitan-rivera/Path.svelte';
	import Closing from '$lib/components/ivan-yarupaitan-rivera/Closing.svelte';
</script>

<SEO
	title="Ivan Yarupaitan Rivera, ingeniero de sistemas | Vanchi"
	description="Ingeniero de sistemas colegiado (CIP 367539) y fundador de Vanchi, en Huancayo, Perú. Construye asistentes de IA y software a medida para empresas."
	type="profile"
	pageType="ProfilePage"
	url="https://www.vanchi.pro/ivan-yarupaitan-rivera"
	breadcrumbs={[{ name: 'Ivan Yarupaitan Rivera', item: '/ivan-yarupaitan-rivera' }]}
/>

<Profile />
<Work />
<Path />
<Closing />
