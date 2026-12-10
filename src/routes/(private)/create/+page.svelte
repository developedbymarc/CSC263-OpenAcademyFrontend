<script>
	import CourseForm from "#lib/pages/CourseCreation/CourseForm.svelte";

	let { data, form } = $props();
</script>

<CourseForm {data} actionData={form} />
