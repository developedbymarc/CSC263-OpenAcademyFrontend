<script lang="ts">
	import Card from '#lib/components/Card/Card.svelte';

	let { data } = $props();
	const asNumber = (value: unknown) => Number(value);
</script>

<section class="flex flex-direction-column gap-1">
	<h2>Student completion rates</h2>
	{#each data.students as student (student.studentId)}
		<Card class="flex flex-direction-column gap-0-5">
			<div class="flex align-items-center justify-content-space-between">
				<strong>{student.studentName}</strong>
				<span>{asNumber(student.completionPercentage)}%</span>
			</div>
			<progress
				value={asNumber(student.completionPercentage)}
				max="100"
				aria-label="{student.studentName} course completion"
			></progress>
			<p class="clr-muted fs1">
				{asNumber(student.completedLessons)} of {asNumber(student.totalLessons)} lessons completed
			</p>
			{#each student.modules as module (module.moduleId)}
				<p class="clr-muted fs1">
					{module.moduleTitle}: {asNumber(module.completionPercentage)}% complete
				</p>
			{/each}
		</Card>
	{:else}
		<p class="clr-muted">No enrolled students yet.</p>
	{/each}
</section>
