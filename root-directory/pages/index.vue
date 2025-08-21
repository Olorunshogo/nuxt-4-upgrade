
<script setup lang='ts'>
const { data } = useFetch('/test')
    
</script>

<template>
    <main class="p-4">
        <div>
            <h1 class="text-3xl font-bold text-green-400">Nuxt Auth Utils</h1>
            <p v-if="data">{{ data }}</p>
        </div>
    </main>
</template>

<style lang="css" scoped>

</style>