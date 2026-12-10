<script lang="ts">
	import { resolve } from '$app/paths';
	import Button from '#lib/components/Button/Button.svelte';
	import Card from '#lib/components/Card/Card.svelte';
	import LinkButton from '#lib/components/Button/LinkButton.svelte';
	import NumberInput from '#lib/components/Inputs/NumberInput.svelte';
	import RadioInput from '#lib/components/Inputs/RadioInput.svelte';
	import TextAreaInput from '#lib/components/Inputs/TextAreaInput.svelte';
	import TextInput from '#lib/components/Inputs/TextInput.svelte';
	import { enhanceWithPending } from '#lib/utils/enhanceWithPending.ts';

	type QuizOption = { id: number; text: string };
	type QuizQuestion = {
		id: number;
		text: string;
		options: QuizOption[];
		correctOption: number | null;
	};

	let { data, form } = $props();
	let nextQuestionId = 1;
	let nextOptionId = 2;
	let questions = $state<QuizQuestion[]>([createQuestion()]);
	let title = $state('');
	let description = $state('');
	let passingPercentage = $state(70);
	let createPending = $state(false);

	function createQuestion(): QuizQuestion {
		return {
			id: nextQuestionId++,
			text: '',
			options: [
				{ id: nextOptionId++, text: '' },
				{ id: nextOptionId++, text: '' }
			],
			correctOption: null
		};
	}

	function addQuestion() {
		if (questions.length < 20) questions.push(createQuestion());
	}

	function removeQuestion(id: number) {
		if (questions.length > 1) questions = questions.filter((question) => question.id !== id);
	}

	function addOption(question: QuizQuestion) {
		if (question.options.length < 10) question.options.push({ id: nextOptionId++, text: '' });
	}

	function removeOption(question: QuizQuestion, optionIndex: number) {
		if (question.options.length <= 2) return;
		question.options.splice(optionIndex, 1);
		if (question.correctOption === optionIndex) question.correctOption = null;
		else if (question.correctOption !== null && question.correctOption > optionIndex) {
			question.correctOption -= 1;
		}
	}
</script>

<section class="flex flex-direction-column gap-1">
	<div>
		<LinkButton
			href={resolve('/(private)/courses/[courseId]', { courseId: data.course.id })}
			class="button-outline button-flat"
		>Back to course</LinkButton>
	</div>
	<h2>{data.module.title} quizzes</h2>
	{#each data.quizzes as quiz (quiz.id)}
		<Card class="quiz-card">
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
		<form
			method="POST"
			action="?/create"
			use:enhanceWithPending={(pending) => (createPending = pending)}
			class="quiz-form"
		>
			<h3>Create a quiz</h3>
			<TextInput
				bind:value={title}
				label="Title"
				placeholder="Enter quiz title"
				type="text"
				name="title"
				maxlength={200}
				required
			/>
			<TextAreaInput
				bind:value={description}
				label="Description"
				placeholder="Add an optional description"
				name="description"
				rows={3}
				maxlength={2000}
			/>
			<NumberInput
				bind:value={passingPercentage}
				label="Pass threshold (%)"
				name="passingPercentage"
				min={0}
				max={100}
				step={1}
				required
			/>
			<input type="hidden" name="questionCount" value={questions.length} />
			{#each questions as question, questionIndex (question.id)}
				<fieldset class="quiz-question">
					<legend>Question {questionIndex + 1}</legend>
					<input type="hidden" name="optionCount_{questionIndex}" value={question.options.length} />
					<TextAreaInput
						bind:value={question.text}
						label="Question text"
						name="question_{questionIndex}"
						rows={2}
						maxlength={1000}
						required
					/>
					<p class="clr-muted fs1">Select the radio button beside the correct answer.</p>
					<div class="flex flex-direction-column gap-0-5">
						{#each question.options as option, optionIndex (option.id)}
							<div class="quiz-option">
								<RadioInput
									label="Mark answer {optionIndex + 1} as correct"
									name="correctOption_{questionIndex}"
									value={optionIndex}
									bind:group={question.correctOption}
									required={optionIndex === 0}
								/>
								<TextInput
									bind:value={option.text}
									label="Answer {optionIndex + 1}"
									placeholder="Enter answer option"
									type="text"
									name="option_{questionIndex}_{optionIndex}"
									maxlength={500}
									required
								/>
								<Button
									type="button"
									class="button-outline button-flat"
									accent="error"
									disabled={question.options.length <= 2}
									aria-label="Remove answer {optionIndex + 1} from question {questionIndex + 1}"
									onclick={() => removeOption(question, optionIndex)}
								>Remove</Button>
							</div>
						{/each}
					</div>
					<div class="quiz-question-actions">
						<Button
							type="button"
							class="button-outline button-flat"
							onclick={() => addOption(question)}
							disabled={question.options.length >= 10}
						>Add answer</Button>
						<Button
							type="button"
							class="button-outline button-flat"
							accent="error"
							onclick={() => removeQuestion(question.id)}
							disabled={questions.length <= 1}
							aria-label="Remove question {questionIndex + 1}"
						>Remove question</Button>
					</div>
				</fieldset>
			{/each}
			<Button
				type="button"
				class="button-outline button-flat"
				onclick={addQuestion}
				disabled={questions.length >= 20}
			>Add question</Button>
			{#if form?.error}<p class="clr-error" role="alert">{form.error}</p>{/if}
			{#if form?.createdQuizId}<p class="clr-accent" role="status">Quiz created.</p>{/if}
			<div><Button type="submit" loading={createPending}>Create quiz</Button></div>
		</form>
	{/if}
</section>

<style>
	:global(.quiz-card) {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.quiz-form {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		max-width: 56rem;
		width: 100%;
	}

	.quiz-question {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		min-width: 0;
		border: var(--globBorderThickness) solid var(--bgOverlay);
		padding: 1rem;
	}

	.quiz-option {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		align-items: end;
		gap: 0.75rem;
	}

	.quiz-question-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	@media (max-width: 40rem) {
		:global(.quiz-card) {
			align-items: stretch;
			flex-direction: column;
		}

		.quiz-option {
			grid-template-columns: auto minmax(0, 1fr);
		}

		.quiz-option :global(button) {
			grid-column: 2;
			justify-self: start;
		}
	}
</style>
