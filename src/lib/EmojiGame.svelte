<script lang="ts">
	import { getCategories, getRandomEmoji } from '$lib/emojis.js';
	import type { Emoji } from '$lib/emojis.js';

	let selectedCategory = $state('animals');
	let selectedLang = $state<'en' | 'ru' | 'es'>('en');
	let currentEmoji = $state<Emoji | null>(null);
	let isAnimating = $state(false);

	const categories = getCategories();

	const languages = [
		{ code: 'en', label: 'English' },
		{ code: 'ru', label: 'Русский' },
		{ code: 'es', label: 'Español' }
	] as const;

	function handleEmojiSelect() {
		isAnimating = true;
		currentEmoji = getRandomEmoji(selectedCategory);
		setTimeout(() => {
			isAnimating = false;
		}, 300);
	}

	function getEmojiName(emoji: Emoji | null): string {
		if (!emoji) return '';
		return emoji.langs[selectedLang];
	}
</script>

<div class="emoji-game">
	<h1>Emoji Game</h1>

	<div class="category-tabs">
		{#each categories as category (category.id)}
			<button
				class="tab"
				class:active={selectedCategory === category.id}
				onclick={() => (selectedCategory = category.id)}
			>
				<span class="tab-icon">{category.icon}</span>
				<span class="tab-name">{category.name}</span>
			</button>
		{/each}
	</div>

	<div class="language-selector">
		<select bind:value={selectedLang}>
			{#each languages as lang (lang.code)}
				<option value={lang.code}>{lang.label}</option>
			{/each}
		</select>
	</div>

	<div class="emoji-display">
		<div class="emoji-card" class:animating={isAnimating}>
			{currentEmoji?.symbol ?? '❓'}
		</div>
		{#if currentEmoji}
			<div class="emoji-name">{getEmojiName(currentEmoji)}</div>
		{/if}
	</div>

	<button class="randomize-btn" onclick={handleEmojiSelect}> 🎲 Get Random Emoji </button>
</div>

<style>
	.emoji-game {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 2rem;
		min-height: 100vh;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
	}

	h1 {
		color: white;
		font-size: 3rem;
		margin-bottom: 2rem;
		text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
	}

	.category-tabs {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		justify-content: center;
		margin-bottom: 1rem;
		max-width: 800px;
	}

	.tab {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.75rem 1.5rem;
		border: none;
		border-radius: 2rem;
		background: rgba(255, 255, 255, 0.2);
		color: white;
		font-size: 1rem;
		cursor: pointer;
		transition: all 0.3s ease;
	}

	.tab:hover {
		background: rgba(255, 255, 255, 0.3);
		transform: translateY(-2px);
	}

	.tab.active {
		background: white;
		color: #667eea;
		box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
	}

	.tab-icon {
		font-size: 1.25rem;
	}

	.tab-name {
		font-weight: 600;
	}

	.language-selector {
		margin-bottom: 2rem;
	}

	.language-selector select {
		padding: 0.75rem 1.5rem;
		font-size: 1rem;
		border: none;
		border-radius: 2rem;
		background: rgba(255, 255, 255, 0.9);
		color: #667eea;
		cursor: pointer;
		outline: none;
		transition: all 0.3s ease;
	}

	.language-selector select:hover {
		background: white;
		box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
	}

	.emoji-display {
		display: flex;
		flex-direction: column;
		align-items: center;
		margin: 2rem 0;
		min-height: 280px;
	}

	.emoji-card {
		width: 200px;
		height: 200px;
		background: white;
		border-radius: 2rem;
		display: flex;
		justify-content: center;
		align-items: center;
		font-size: 8rem;
		box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
		transition:
			transform 0.3s ease,
			box-shadow 0.3s ease;
	}

	.emoji-card.animating {
		transform: scale(0.9) rotate(10deg);
	}

	.emoji-card:hover {
		box-shadow: 0 15px 50px rgba(0, 0, 0, 0.4);
	}

	.emoji-name {
		margin-top: 1rem;
		font-size: 1.5rem;
		color: white;
		text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
		font-weight: 600;
		min-height: 2rem;
	}

	.randomize-btn {
		padding: 1rem 2rem;
		font-size: 1.25rem;
		font-weight: 600;
		color: #667eea;
		background: white;
		border: none;
		border-radius: 1rem;
		cursor: pointer;
		transition: all 0.3s ease;
		box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
	}

	.randomize-btn:hover {
		transform: translateY(-3px);
		box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
	}

	.randomize-btn:active {
		transform: translateY(-1px);
	}
</style>
