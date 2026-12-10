<script lang="ts">
	import { resolve } from '$app/paths';
	import Button from '#lib/components/Button/Button.svelte';
	import Card from '#lib/components/Card/Card.svelte';
	import LinkButton from '#lib/components/Button/LinkButton.svelte';
	import RadioInput from '#lib/components/Inputs/RadioInput.svelte';
	import type { QuizAnswerResultDto } from '#lib/api/models/QuizAnswerResultDto.ts';
	import { enhanceWithPending } from '#lib/utils/enhanceWithPending.ts';

	let { data, form } = $props();
	let submitPending = $state(false);
	const asNumber = (value: unknown) => Number(value);
</script>

<section class="flex flex-direction-column gap-1">
	<nav class="flex flex-wrap gap-1" aria-label="Quiz navigation">
		<LinkButton
			href={resolve('/(private)/courses/[courseId]/modules/[moduleId]/quizzes', {
				courseId: data.course.id,
				moduleId: data.module.id
			})}
			class="button-outline button-flat"
		>Back to quizzes</LinkButton>
		<LinkButton
			href={resolve('/(private)/courses/[courseId]', { courseId: data.course.id })}
			class="button-outline button-flat"
		>Back to course</LinkButton>
	</nav>
	<header>
		<h2>{data.quiz.title}</h2>
		<p class="clr-muted">{data.quiz.description}</p>
		<p>Pass threshold: {asNumber(data.quiz.passingPercentage)}%</p>
	</header>

	{#if data.canTakeQuiz}
		<form
			method="POST"
			action="?/submit"
			use:enhanceWithPending={(pending) => (submitPending = pending)}
			class="flex flex-direction-column gap-1"
		>
			{#each data.quiz.questions as question (question.id)}
				<fieldset class="flex flex-direction-column gap-0-5">
					<legend>{question.text}</legend>
					{#each question.options as option (option.id)}
						<RadioInput
							label={option.text}
							name="answer_{question.id}"
							value={option.id}
							required
						/>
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
					<LinkButton
						href={resolve('/(private)/courses/[courseId]/modules/[moduleId]/quizzes', {
							courseId: data.course.id,
							moduleId: data.module.id
						})}
					>Return to quizzes</LinkButton>
				</Card>
			{/if}
			<div><Button type="submit" loading={submitPending}>Submit answers</Button></div>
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
