<script lang="ts">
	import Course from '#lib/pages/Course/Course.svelte';

	let { data, form } = $props();
</script>

<Course
	course={data.course}
	progress={data.studentProgress}
	progressError={data.progressError}
	canViewStudentProgress={data.canViewStudentProgress}
	canRequestCertificate={data.canMarkComplete}
	editorData={{ form: data.editorForm }}
	actionData={form}
	certificateHtml={form?.certificateHtml}
	certificateError={form?.certificateError}
/>
