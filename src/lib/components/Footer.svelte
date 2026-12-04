<script lang="ts">
	import { resolve } from '$app/paths';

	const year = new Date().getFullYear();
</script>

<footer class="w-full border-t vanchi-hairline bg-base-200 font-sans text-sm text-base-content/50">
	<!-- Matriz de enlaces -->
	<div class="mx-auto footer max-w-5xl grid-cols-1 gap-0 border-x border-base-300 md:grid-cols-2">
		<!-- Columna 1: Índice del sistema -->
		<nav
			class="flex min-h-40 w-full flex-col gap-2 border-b border-base-300 p-8 md:border-r md:border-b-0"
		>
			<span class="mb-2 text-sm font-semibold text-base-content">Índice</span>
			<div class="grid max-w-xs grid-cols-2 gap-x-4 gap-y-2">
				<a href={resolve('/(main)/servicios')} class="link text-base-content/60 link-hover"
					>Servicios</a
				>
				<a href={resolve('/(main)/proyectos')} class="link text-base-content/60 link-hover"
					>Proyectos</a
				>
				<a href={resolve('/(main)/metodologia')} class="link text-base-content/60 link-hover"
					>Metodología</a
				>
				<a href={resolve('/(main)/precios')} class="link text-base-content/60 link-hover">Precios</a
				>
				<a href={resolve('/(main)/sectores')} class="link text-base-content/60 link-hover"
					>Sectores</a
				>
				<a href={resolve('/(main)/contacto')} class="link text-base-content/60 link-hover"
					>Contacto</a
				>
			</div>
		</nav>

		<!-- Columna 2: Protocolos legales -->
		<nav class="flex min-h-40 w-full flex-col gap-2 border-b border-base-300 p-8 md:border-b-0">
			<span class="mb-2 text-sm font-semibold text-base-content">Legal</span>
			<a href={resolve('/politica-de-privacidad')} class="link text-base-content/60 link-hover"
				>Política de Privacidad</a
			>
			<a href={resolve('/condiciones-del-servicio')} class="link text-base-content/60 link-hover"
				>Condiciones del Servicio</a
			>
			<a
				href={resolve('/eliminacion-de-datos-de-usuario')}
				class="link text-base-content/60 link-hover">Eliminación de Datos</a
			>
			<a href={resolve('/transparencia')} class="link text-base-content/60 link-hover"
				>Transparencia Fiscal</a
			>
		</nav>
	</div>

	<!-- Registro de propiedad y E-E-A-T -->
	<div class="border-t border-base-300">
		<div
			class="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 border-x border-base-300 p-8 text-sm tracking-normal md:flex-row md:items-center"
		>
			<div class="flex flex-col gap-1">
				<span class="font-bold text-base-content/70">Ivan Gabriel Yarupaitan Rivera</span>
				<span class="text-base-content/40"
					>&copy; {year} Vanchi. Todos los derechos reservados.</span
				>
			</div>
		</div>
	</div>
</footer>
