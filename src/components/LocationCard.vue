<script setup>
defineProps({
  location: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="group relative h-[420px] overflow-hidden rounded sm:h-[500px]">
    <img
      :src="location.image"
      :alt="location.title"
      class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
    <div class="absolute inset-0 bg-gradient-to-t from-[rgba(0,37,80,0.8)] via-transparent to-transparent" />
    <div class="absolute bottom-0 left-0 flex flex-col gap-2 p-8">
      <h3 class="font-display text-[28px] font-extrabold tracking-[-0.025em] text-white sm:text-[30px]">
        {{ location.title }}
      </h3>
      <p class="text-base font-medium text-[rgba(255,255,255,0.8)]">
        {{ location.subtitle }}
      </p>
    </div>
  </article>
</template>
