<script lang="ts">
	import { setValue } from "@lib/store";
	import { storedValue } from "@lib/stored.svelte";
	import { BALANCE_KEY, type BalanceMode } from "./balance";

	const OPTIONS: { value: BalanceMode; label: string; title: string }[] = [
		{
			value: "bank",
			label: "Match the bank",
			title: "Real transactions keep Actual's balance, leaving out scheduled ones before them.",
		},
		{
			value: "forecast",
			label: "Forecast",
			title: "Every row shows the balance on its date, scheduled transactions before it included.",
		},
	];

	const stored = storedValue<unknown>(BALANCE_KEY, "bank");
	const mode = $derived(stored.current === "forecast" ? "forecast" : "bank");
</script>

<div class="abt-seg abt-seg--sm" role="group" aria-label="Running balance">
	<span class="abt-seg__label">Running balance</span>
	{#each OPTIONS as opt (opt.value)}
		<button
			type="button"
			aria-pressed={mode === opt.value}
			title={opt.title}
			onclick={() => void setValue(BALANCE_KEY, opt.value)}
		>
			{opt.label}
		</button>
	{/each}
</div>
