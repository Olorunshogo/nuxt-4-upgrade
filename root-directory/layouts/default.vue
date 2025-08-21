
<script lang="ts" setup>

</script>

<template>
  <div class="default-layout scroll-smooth bg-transparent">
    <NavBar class="sticky z-[99] inset-0 bottom-[unset] cursor-default w-full h-full" />
      <slot></slot>
    <!-- <FooTer /> -->
  </div>
</template>


<style lang="css" scoped>
  .default-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: max-content minmax(0, 1fr) max-content;
    min-height: 100vh;
    min-height: 100dvh;
    width: 100vw;
  }
</style>