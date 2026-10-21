<!-- src/lib/ui/DateTimePicker.svelte -->

<script lang="ts">
	let {
		value = $bindable(null),
		label = 'Wybierz datę i czas:',
		minDate = new Date().toISOString().split('T')[0],
		disabled = false,
		required = false,
		onchange
	}: {
		value?: Date | null;
		label?: string;
		minDate?: string;
		disabled?: boolean;
		required?: boolean;
		onchange?: (date: Date | null) => void;
	} = $props();

	let dateValue = $state('');
	let timeValue = $state('');

	const isComplete = $derived(dateValue && timeValue);
	const isPartial = $derived((dateValue || timeValue) && !isComplete);

	$effect(() => {
		if (dateValue && timeValue) {
			const combined = new Date(`${dateValue}T${timeValue}`);
			value = combined;
			onchange?.(null);
		} else if (dateValue || timeValue) {
			value = null;
			onchange?.(null);
		}
	});

	function clearValue(): void {
		dateValue = '';
		timeValue = '';
		value = null;
		onchange?.(null);
	}

	function fdt(date: Date): string {
		return date.toLocaleString('pl-PL', {
			weekday: 'short',
			day: '2-digit',
			month: '2-digit',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit'
		});
	}
</script>

<div class="picker">
	{#if label}<div class="mb-2">{label}</div>{/if}
	<div class="mb-2">
		<i class="fa-solid fa-calendar-days"></i>
		<input type="date" class="f-wide" bind:value={dateValue} min={minDate} {disabled} {required} />
	</div>
	<div>
		<i class="fa-solid fa-clock"></i>
		<input type="time" class="f-wide" bind:value={timeValue} {disabled} {required} step="900" />
	</div>

	{#if isComplete && value}
		<div class="mt-2">
			<div class="bg-success fs-xs py-2 flex-r j-between a-center">
				<i class="fa-solid fa-circle-check me-1"></i>
				<strong>{fdt(value)}</strong>
			</div>
			{#if !disabled}
				<button type="button" class="xs" onclick={clearValue} aria-label="Wyczyść">
					<i class="fa-solid fa-x"></i>
				</button>
			{/if}
		</div>
	{:else if isPartial}
		<div class="mt-2">
			<div class="bg-warning fs-xs py-2">
				<i class="fa-solid fa-triangle-exclamation me-1"></i>
				{#if !dateValue}Wybierz datę{/if}
				{#if !timeValue}Wybierz godzinę{/if}
			</div>
		</div>
	{/if}
</div>
