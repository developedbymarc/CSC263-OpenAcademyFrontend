<script lang="ts">
	import Button from "#lib/components/Button/Button.svelte";
	import TextAreaInput from "#lib/components/Inputs/TextAreaInput.svelte";
	import TextInput from "#lib/components/Inputs/TextInput.svelte";
	import type { ICourseData } from "#lib/forms.ts";
	import type { SuperForm } from "sveltekit-superforms";
	import LessonForm from "./LessonForm.svelte";
	import Card from "#lib/components/Card/Card.svelte";

	let { form, errors, constraints, idx }: Pick<SuperForm<ICourseData>, "form" | "errors" | "constraints"> & { idx: number } = $props();
	const addLesson = () => {
        form.update((course) => {
            course.modules[idx].lessons = [
                ...course.modules[idx].lessons,
                {
                    title: "",
                    description: "",
                    order: course.modules[idx].lessons.length,
                    content: ""
                }
            ]

            return course;
        }, { taint: false })
    }

	const removeModule = () =>
		form.update(
			(course) => {
				const modules = course.modules.filter((_, moduleIndex) => moduleIndex !== idx);
				modules.forEach((module, moduleIndex) => (module.order = moduleIndex));
				return { ...course, modules };
			},
			{ taint: false }
		);

	const moveModule = (direction: -1 | 1) =>
		form.update(
			(course) => {
				const target = idx + direction;
				if (target < 0 || target >= course.modules.length) return course;
				const modules = [...course.modules];
				[modules[idx], modules[target]] = [modules[target], modules[idx]];
				modules.forEach((module, moduleIndex) => (module.order = moduleIndex));
				return { ...course, modules };
			},
			{ taint: false }
		);
</script>

<div class="flex flex-direction-column gap-1">
    <div class="flex align-items-center justify-content-space-between">
        <h2>Module {idx + 1}</h2>

        <div class="flex gap-2">
            <div class="flex gap-1">
                <Button
                    onclick={removeModule}
                    class="button-outline button-flat"
                    accent="error"
                    type="button"
                >
                        Remove
                </Button>
            </div>

            {#if $form.modules.length > 1}
                <div class="flex gap-0-5">
                    <Button
                        type="button"
                        class="button-outline button-flat"
                        aria-label="Move module {idx + 1} up"
                        disabled={idx === 0}
                        onclick={() => moveModule(-1)}
                    >
                        <i class="fa-solid fa-caret-up"></i>
                    </Button>
                    <Button
                        type="button"
                        class="button-outline button-flat"
                        aria-label="Move module {idx + 1} down"
                        disabled={idx === $form.modules.length - 1}
                        onclick={() => moveModule(1)}
                    >
                        <i class="fa-solid fa-caret-down"></i>
                    </Button>
                </div>
            {/if}
        </div>
    </div>

    <TextInput
        {...$constraints?.modules?.title}
        bind:value={$form.modules[idx].title}
        errors={$errors.modules?.[idx]?.title}

        label="Title"
        placeholder="Enter module title"
        type="text"
        name="title"
    />
    <TextAreaInput
        {...$constraints?.modules?.description}
        bind:value={$form.modules[idx].description}
        errors={$errors.modules?.[idx]?.description}

        label="Description"
        placeholder="Enter module description"
        name="description"
    />
</div>

<div class="flex flex-direction-column gap-1 margin-block-start-1">
    <h2>Lessons</h2>
    {#each $form.modules[idx].lessons as lesson, lessonIdx (lessonIdx)}
        <Card class="card-medium">
            <LessonForm {form} {errors} {constraints} moduleIdx={idx} idx={lessonIdx} />
        </Card>
    {/each}
    <Button onclick={addLesson} type="button" class="button-outline button-flat">Add Lesson</Button>
</div>
