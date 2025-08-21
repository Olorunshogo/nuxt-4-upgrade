<script setup lang="ts">
const { loggedIn, session, user, fetch, clear } = useUserSession();

definePageMeta({
    middleware: "auth"
})
</script>
<template>
    <section class="p-4">
        <h2>Dashboard is a protected page</h2>
        <p class="mb-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel eaque modi magnam sed! Natus, distinctio saepe, laudantium hic pariatur commodi dolorum ullam temporibus animi iusto amet, placeat nemo voluptatem quos!</p>
        <pre>{{ user }}</pre>
        <p>Logged in:{{ loggedIn }}</p>
    </section>
</template>