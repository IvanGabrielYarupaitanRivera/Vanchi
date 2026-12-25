import type { Component } from 'svelte';

export type ExternalUrl = `https://${string}` | `http://${string}`;

export interface ProjectAssets {
	liveUrl?: ExternalUrl;
	videoYoutube?: ExternalUrl;
	repoUrl?: ExternalUrl;
}

export interface CaseStudy {
	id: string;
	meta: {
		title: string;
		/** Título para Google: nombre y qué es. */
		seoTitle: string;
		/** Descripción para Google, hasta 155 caracteres. No se muestra en la página. */
		description: string;
		tagline: string;
		date: string;
		role: string;
		keywords: string[];
		stack: string[];
		bgHero: { src: string; alt: string };
		ogImage?: { src: string; alt: string };
	};
	context: {
		client: string;
		logo: string;
		problem: string;
		constraints: string[];
	};
	myRole: {
		description: string;
		deliverables: string[];
	};
	research: {
		methods: string[];
		findings: { title: string; desc: string }[];
		insight: string;
	};
	solution: {
		concept: string;
		decisions: string[];
	};
	ui: {
		description: string;
		gallery: { src: string; alt: string; caption: string }[];
	};
	tech: {
		stackDetails: string;
		logos: Component[];
		logosNombres: string[];
	};
	results: {
		metrics: { value: string; label: string }[];
		feedback: string;
	};
	assets: ProjectAssets;
}
