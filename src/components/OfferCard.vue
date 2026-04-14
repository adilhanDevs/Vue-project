<script setup>
import AppButton from './AppButton.vue'
import IconHeart from './icons/IconHeart.vue'
import IconStar from './icons/IconStar.vue'

defineProps({
  offer: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article class="overflow-hidden rounded bg-white ring-1 ring-[rgba(195,198,209,0.15)]">
    <div class="relative h-64 overflow-hidden">
      <img :src="offer.image" :alt="offer.title" class="h-full w-full object-cover" />
      <button
        type="button"
        class="absolute right-4 top-4 inline-flex rounded-[12px] bg-[rgba(255,255,255,0.2)] p-2 text-white backdrop-blur-md"
        aria-label="Save offer"
      >
        <IconHeart />
      </button>
    </div>

    <div class="space-y-2 p-6">
      <div class="flex items-center justify-between gap-4">
        <p class="text-xs font-semibold uppercase tracking-[0.05em] text-slate">
          {{ offer.region }}
        </p>
        <div class="flex items-center gap-1 text-[#1b1c1c]">
          <IconStar class="text-[#f59e0b]" />
          <span class="font-display text-xs font-bold">{{ offer.rating }}</span>
        </div>
      </div>

      <h3 class="font-display text-xl font-bold leading-7 text-ink">
        {{ offer.title }}
      </h3>

      <div class="flex items-center justify-between gap-4 pt-2">
        <p class="flex items-baseline gap-1.5">
          <span class="font-display text-lg font-extrabold leading-7 text-ink">{{ offer.price }}</span>
          <span class="text-sm font-medium text-slate">/ night</span>
        </p>
        <AppButton variant="primary">Book</AppButton>
      </div>
    </div>
  </article>
</template>
