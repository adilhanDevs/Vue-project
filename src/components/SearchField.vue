<script setup>
import IconCalendar from './icons/IconCalendar.vue'
import IconChevronDown from './icons/IconChevronDown.vue'
import IconMapPin from './icons/IconMapPin.vue'
import IconPaw from './icons/IconPaw.vue'
import IconUsers from './icons/IconUsers.vue'

defineProps({
  label: String,
  value: String,
  icon: {
    type: String,
    default: '',
  },
})

const iconMap = {
  calendar: IconCalendar,
  chevron: IconChevronDown,
  map: IconMapPin,
  paw: IconPaw,
  users: IconUsers,
}
</script>

<template>
  <div class="relative flex min-w-0 flex-1 items-center">
    <component
      :is="iconMap[icon]"
      v-if="iconMap[icon]"
      class="absolute left-4 top-1/2 -translate-y-1/2 text-[#5191fa]"
    />
    <div class="flex min-w-0 flex-1 flex-col gap-0.5 px-6 py-5" :class="iconMap[icon] ? 'pl-14' : 'pl-6'">
      <span class="font-site text-sm font-normal text-[#5e6d77]">{{ label }}</span>
      <div class="flex items-center justify-between gap-3">
        <span
          class="truncate font-site text-base text-[#5191fa]"
        >
          {{ value }}
        </span>
      </div>
    </div>
  </div>
</template>
