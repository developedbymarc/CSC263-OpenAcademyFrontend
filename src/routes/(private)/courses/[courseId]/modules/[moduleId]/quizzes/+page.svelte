<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import Button from '#lib/components/Button/Button.svelte';
	import Card from '#lib/components/Card/Card.svelte';
	import LinkButton from '#lib/components/Button/LinkButton.svelte';

	let { data, form } = $props();
</script>

<section class="flex flex-direction-column gap-1">
	<h2>{data.module.title} quizzes</h2>
	{#each data.quizzes as quiz (quiz.id)}
		<Card class="flex align-items-center justify-content-space-between">
			<div>
				<h3>{quiz.title}</h3>
				<p class="clr-muted">{quiz.description}</p>
			</div>
			<LinkButton
				href={resolve('/(private)/courses/[courseId]/modules/[moduleId]/quizzes/[quizId]', {
					courseId: data.course.id,
					moduleId: data.module.id,
					quizId: quiz.id
				})}>Open quiz</LinkButton
			>
		</Card>
	{:else}
		<p class="clr-muted">No quizzes in this module yet.</p>
	{/each}

	{#if data.canManageQuizzes}
		<form method="POST" action="?/create" use:enhance class="flex flex-direction-column gap-1">
			<h3>Create a quiz</h3>
			<label>Title <input name="title" required maxlength="200" /></label>
			<label>Description <textarea name="description" rows="3"></textarea></label>
			<label
				>Pass threshold (%) <input
					name="passingPercentage"
					type="number"
					min="0"
					max="100"
					step="1"
					value="70"
					required
				/></label
			>
			{#each [0, 1, 2] as questionIndex (questionIndex)}
				<fieldset class="flex flex-direction-column gap-0-5">
					<legend>Question {questionIndex + 1}</legend>
					<label>
						Question text
						<textarea name="question_{questionIndex}" rows="2" required={questionIndex === 0}></textarea>
					</label>
					<p class="clr-muted fs1">Add at least two options, then select the correct answer.</p>
					{#each [0, 1, 2, 3] as optionIndex (optionIndex)}
						<div class="flex gap-0-5 align-items-center">
							<input
								id="correct-{questionIndex}-{optionIndex}"
								type="radio"
								name="correctOption_{questionIndex}"
								value={optionIndex}
								required={optionIndex === 0 && questionIndex === 0}
							/>
							<label class="sr-only" for="correct-{questionIndex}-{optionIndex}">
								Mark answer {optionIndex + 1} as correct for question {questionIndex + 1}
							</label>
							<input
								name="option_{questionIndex}_{optionIndex}"
								aria-label="Question {questionIndex + 1}, answer option {optionIndex + 1}"
							/>
						</div>
					{/each}
				</fieldset>
			{/each}
			{#if form?.error}<p class="clr-error" role="status">{form.error}</p>{/if}
			{#if form?.createdQuizId}<p class="clr-accent" role="status">Quiz created.</p>{/if}
			<div><Button type="submit">Create quiz</Button></div>
		</form>
	{/if}
</section>
