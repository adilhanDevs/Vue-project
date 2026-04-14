<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
  },
  wide: {
    type: Boolean,
    default: false,
  },
})

const styles = {
  primary:
    'bg-ink text-white hover:bg-[#073b75] rounded',
  peach:
    'bg-accent text-[#2b1700] hover:bg-[#ffd1a0] rounded',
  ghost:
    'border border-[rgba(195,198,209,0.15)] text-ink hover:border-[rgba(0,37,80,0.25)] rounded',
}
</script>

<template>
  <button
    type="button"
    :class="[
      'inline-flex items-center justify-center px-6 py-2.5 font-display text-sm font-extrabold uppercase tracking-[0.1em]',
      styles[variant],
      wide ? 'w-full sm:w-auto' : '',
    ]"
  >
    <slot />
  </button>
</template>
