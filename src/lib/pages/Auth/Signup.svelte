<script lang="ts">
	import Button from "#lib/components/Button/Button.svelte";
	import TextInput from "#lib/components/Inputs/TextInput.svelte";
	import { resolve } from "$app/paths";
    import { superForm } from 'sveltekit-superforms';
    import { untrack } from 'svelte';
	import { yupClient } from "sveltekit-superforms/adapters";
	import FormMessage from "#lib/components/FormMessage/FormMessage.svelte";
	import { SignUpSchema, type ISignUpData } from "#lib/forms.ts";
	import Logo from "#lib/components/Logo/Logo.svelte";
	import SelectInput from "#lib/components/Inputs/SelectInput.svelte";
	import { EUserRole } from "#lib/types/entities/user.ts";

    let { data } = $props();
    const { form, constraints, errors, enhance, message, submitting } = superForm<ISignUpData, string>(untrack(() => data.form), {
      validators: yupClient(SignUpSchema),
      validationMethod: 'oninput'
    });
</script>

<section class="center">
    <form class="form-container flex flex-direction-column gap-2" method="POST" use:enhance>
        <a href="{resolve('/')}" data-active="true"><span aria-hidden="true">&lt;</span> Go back</a>

        <h2 class="text-align-center"><span class="text-stroke clr-accent"><Logo /></span> / register</h2>
        <div class="form-container__inputs flex flex-direction-column gap-1-25">
            <TextInput
                {...$constraints.username}
                bind:value={$form.username}
                errors={$errors.username}

                label="Username"
                type="text"
                placeholder="Enter username"
                name="username"
            />
            <div class="flex gap-1">
                <TextInput
                    {...$constraints.firstName}
                    bind:value={$form.firstName}
                    errors={$errors.firstName}

                    label="First Name"
                    type="text"
                    placeholder="Enter first name"
                    name="firstName"
                />
                <TextInput
                    {...$constraints.lastName}
                    bind:value={$form.lastName}
                    errors={$errors.lastName}

                    label="Last Name"
                    type="text"
                    placeholder="Enter last name"
                    name="lastName"
                />
            </div>

            <TextInput
                {...$constraints.email}
                bind:value={$form.email}
                errors={$errors.email}

                label="Email"
                type="email"
                placeholder="Enter Email"
                name="email"
            />
            <TextInput
                {...$constraints.password}
                bind:value={$form.password}
                errors={$errors.password}

                label="Password"
                type="password"
                placeholder="Enter password"
                name="password"
            />

            <TextInput
                {...$constraints.confirmedPassword}
                bind:value={$form.confirmedPassword}
                errors={$errors.confirmedPassword}

                label="Confirm Password"
                type="password"
                placeholder="Repeat password"
                name="confirmedPassword"
            />

            <SelectInput
                {...$constraints.role}
                bind:value={$form.role}
                errors={$errors.role}

                containerClass="flex-direction-column"
                label="Role"
                id="role"
                name="role"
                options={Object.values(EUserRole)}
            />

        </div>
        <FormMessage message={$message} />
        <div class="flex flex-direction-column gap-1">
            <Button type="submit" loading={$submitting}>Register</Button>
            <p class="text-center">
                Already have an account?
                <a href="{resolve('auth/login')}" data-active="true">Log in</a>
            </p>
        </div>
    </form>
</section>

<style>
    .form-container {
        min-width: var(--authFormMinWidth);
    }
</style>
