<script lang="ts">
	import type { ButtonProps } from "#lib/types/components/types.ts";
    import "./styles.scss";

    let {
        children,
        onclick,
        class: className,
        accent = "default",
        loading = false,
        disabled = false,
        ...rest
    }: ButtonProps = $props();
</script>

<button
    data-accent={accent ?? ""}
    class="button {className}"
    aria-busy={loading}
    disabled={disabled || loading}
    {onclick}
    {...rest}
>
    {#if loading}<span class="button-spinner" aria-hidden="true"></span>{/if}
    {@render children?.()}
</button>
