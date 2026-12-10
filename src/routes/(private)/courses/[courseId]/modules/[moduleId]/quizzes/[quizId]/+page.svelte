<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '#lib/components/Button/Button.svelte';
	import Card from '#lib/components/Card/Card.svelte';
	import type { QuizAnswerResultDto } from '#lib/api/models/QuizAnswerResultDto.ts';

	let { data, form } = $props();
	const asNumber = (value: unknown) => Number(value);
</script>

<section class="flex flex-direction-column gap-1">
	<header>
		<h2>{data.quiz.title}</h2>
		<p class="clr-muted">{data.quiz.description}</p>
		<p>Pass threshold: {asNumber(data.quiz.passingPercentage)}%</p>
	</header>

	{#if data.canTakeQuiz}
		<form method="POST" action="?/submit" use:enhance class="flex flex-direction-column gap-1">
			{#each data.quiz.questions as question (question.id)}
				<fieldset class="flex flex-direction-column gap-0-5">
					<legend>{question.text}</legend>
					{#each question.options as option (option.id)}
						<label class="flex gap-0-5 align-items-center">
							<input type="radio" name="answer_{question.id}" value={option.id} required />
							{option.text}
						</label>
					{/each}
					{#if form?.attempt}
						{@const answer = form.attempt.answers.find(
							(item: QuizAnswerResultDto) => item.questionId === question.id
						)}
						{#if answer}
							<p class={answer.isCorrect ? 'clr-accent' : 'clr-error'}>
								{answer.isCorrect ? 'Correct answer' : 'Incorrect answer'}
							</p>
						{/if}
					{/if}
				</fieldset>
			{/each}
			{#if form?.submitError}<p class="clr-error" role="status">{form.submitError}</p>{/if}
			{#if form?.attempt}
				<Card class="flex flex-direction-column gap-0-5" role="status">
					<strong
						>{form.attempt.passed ? 'Passed' : 'Not passed'} · {asNumber(
							form.attempt.percentage
						)}%</strong
					>
					<p>{asNumber(form.attempt.score)} of {asNumber(form.attempt.totalQuestions)} correct</p>
				</Card>
			{/if}
			<div><Button type="submit">Submit answers</Button></div>
		</form>
		{#if data.attemptError}<p class="clr-muted" role="status">
				Previous attempts could not be loaded: {data.attemptError}
			</p>{/if}
		{#if data.attempts.length}
			<section class="flex flex-direction-column gap-0-5">
				<h3>Previous attempts</h3>
				{#each data.attempts as attempt (attempt.id)}
					<p>
						{new Date(attempt.submittedAt).toLocaleString()} · {asNumber(attempt.percentage)}% · {attempt.passed
							? 'Passed'
							: 'Not passed'}
					</p>
				{/each}
			</section>
		{/if}
	{:else}
		<p class="clr-muted">Quiz-taking is available to enrolled students.</p>
	{/if}
</section>
