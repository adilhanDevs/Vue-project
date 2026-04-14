<script setup>
defineProps({
  eyebrow: String,
  title: String,
  description: {
    type: Array,
    default: () => [],
  },
  align: {
    type: String,
    default: 'left',
  },
})
</script>

<template>
  <div :class="[align === 'center' ? 'mx-auto items-center text-center' : 'items-start', 'flex flex-col gap-2']">
    <p
      v-if="eyebrow"
      class="font-sans text-xs font-semibold uppercase tracking-[0.1em] text-[#426747]"
    >
      {{ eyebrow }}
    </p>
    <h2 class="font-display text-4xl font-extrabold tracking-[-0.05em] text-ink sm:text-[36px] sm:leading-10">
      {{ title }}
    </h2>
    <div
      v-if="description.length"
      class="space-y-0 font-sans text-base font-medium leading-[1.625] text-inkSoft sm:text-lg"
    >
      <p v-for="line in description" :key="line">{{ line }}</p>
    </div>
  </div>
</template>
