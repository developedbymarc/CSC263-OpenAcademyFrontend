<script lang="ts">
	import Button from '#lib/components/Button/Button.svelte';
	import TextAreaInput from '#lib/components/Inputs/TextAreaInput.svelte';
	import TextInput from '#lib/components/Inputs/TextInput.svelte';
	import FileInput from '#lib/components/Inputs/FileInput.svelte';
	import { CourseSchema, type ICourseData } from '#lib/forms.ts';
	import { untrack } from 'svelte';
	import { fileProxy, superForm } from 'sveltekit-superforms';
	import { yupClient } from 'sveltekit-superforms/adapters';
	import ModuleForm from './ModuleForm.svelte';
	import Card from '#lib/components/Card/Card.svelte';
	import Logo from '#lib/components/Logo/Logo.svelte';
	import FormMessage from '#lib/components/FormMessage/FormMessage.svelte';
	import { enhanceWithPending } from '#lib/utils/enhanceWithPending.ts';

	let {
		data,
		actionData,
		action = '?/create',
		heading = 'create course',
		submitLabel = 'Submit Course'
	} = $props();
	const { form, constraints, errors, enhance, reset, message, submitting } = superForm<
		ICourseData,
		string
	>(
		untrack(() => data.form),
		{
			validators: yupClient(CourseSchema),
			validationMethod: 'onsubmit',
			dataType: 'json'
		}
	);
	const thumbnailFiles = fileProxy(form, 'thumbnail');
	let thumbnailPreview = $state('');
	let thumbnailUploadPending = $state(false);

	$effect(() => {
		const file = $form.thumbnail;
		if (!(file instanceof File)) {
			thumbnailPreview = '';
			return;
		}
		const previewUrl = URL.createObjectURL(file);
		thumbnailPreview = previewUrl;
		return () => URL.revokeObjectURL(previewUrl);
	});

	const addModule = () => {
		form.update(
			(course) => ({
				...course,
				modules: [
					...(course.modules ?? []),
					{
						title: '',
						description: '',
						order: course.modules.length,
						lessons: []
					}
				]
			}),
			{ taint: false }
		);
	};
</script>

<form
	class="course-form flex flex-direction-column gap-1"
	method="POST"
	{action}
	enctype="multipart/form-data"
	use:enhance
>
	<div class="flex flex-direction-column gap-1">
		<h2 class="fs2">
			<span class="text-stroke clr-accent"><Logo /></span> / {heading}
		</h2>
		<TextInput
			{...$constraints.title}
			bind:value={$form.title}
			errors={$errors.title}
			label="Title"
			placeholder="Enter course title"
			type="text"
			name="title"
		/>
		<TextAreaInput
			{...$constraints.description}
			bind:value={$form.description}
			errors={$errors.description}
			label="Description"
			placeholder="Enter course description"
			name="description"
		/>
		<section class="thumbnail-field flex flex-direction-column gap-0-5">
			<FileInput
				label="Course thumbnail (optional)"
				name="thumbnail"
				accept="image/jpeg,image/png"
				bind:files={$thumbnailFiles}
				errors={$errors.thumbnail}
				aria-describedby="thumbnail-requirements"
			/>
			<p class="clr-muted fs1" id="thumbnail-requirements">
				Choose a JPEG or PNG image. The API converts it to WebP.
			</p>
			{#if thumbnailPreview}
				<img class="thumbnail-preview" src={thumbnailPreview} alt="Preview of the selected course thumbnail" />
			{/if}
			{#if $form.thumbnail}
				<p class="clr-muted fs1">Selected: {$form.thumbnail.name}</p>
			{/if}
		</section>
	</div>
	<div class="flex flex-direction-column gap-{$form.modules.length > 0 ? 2 : 1}">
		<h2>Modules</h2>
		{#each $form.modules as _module, moduleIdx (moduleIdx)}
			<Card class="card-medium">
				<ModuleForm {form} {errors} {constraints} idx={moduleIdx} />
			</Card>
		{/each}
		<Button onclick={addModule} type="button" class="button-outline button-flat">Add Module</Button>
	</div>

	<FormMessage message={$message} />
	<div class="flex gap-1 margin-block-start-2 justify-content-space-between">
		<Button type="submit" loading={$submitting}>{submitLabel}</Button>
		<div class="flex align-items-center gap-1">
			<!-- The API has no draft/publish switch yet: new courses are created with the backend's default status. -->
			<Button onclick={() => reset()} type="button" accent="error">Reset</Button>
		</div>
	</div>
</form>

{#if actionData?.thumbnailCourseId}
	<section class="thumbnail-retry flex flex-direction-column gap-1" aria-live="polite">
		{#if actionData.thumbnailUploadError}
			<p class="clr-error">{actionData.thumbnailUploadError}</p>
		{/if}
		{#if actionData.thumbnailUploaded}
			<p class="clr-accent">Thumbnail uploaded successfully.</p>
		{:else}
			<form
				method="POST"
				action="?/uploadThumbnail"
				enctype="multipart/form-data"
				use:enhanceWithPending={(pending) => (thumbnailUploadPending = pending)}
				class="flex flex-direction-column gap-1"
			>
				<input type="hidden" name="courseId" value={actionData.thumbnailCourseId} />
				<FileInput
					label="Retry thumbnail upload"
					name="thumbnail"
					accept="image/jpeg,image/png,image/webp"
					required
				/>
				<p class="clr-muted fs1">JPEG or PNG image. The API converts it to WebP.</p>
				<div><Button type="submit" loading={thumbnailUploadPending}>Upload thumbnail</Button></div>
			</form>
		{/if}
	</section>
{/if}

<style>
	.course-form {
		width: min(100%, 64rem);
		margin-inline: auto;
	}

	.thumbnail-field {
		max-width: 34rem;
	}

	.thumbnail-preview {
		width: min(100%, 24rem);
		max-height: 14rem;
		object-fit: cover;
		border-radius: var(--globBorderRadius);
		border: var(--globBorderThickness) solid var(--bgOverlay);
	}

	.thumbnail-retry {
		width: min(100%, 64rem);
		margin-inline: auto;
		padding: 1rem;
		border: var(--globBorderThickness) solid var(--bgOverlay);
	}

	@media (max-width: 40rem) {
		.course-form :global(.flex.gap-1.margin-block-start-2) {
			align-items: stretch;
			flex-direction: column-reverse;
		}
	}
</style>
