<script setup>
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import { navGroups, topbarActions } from '../data/content'

const mobileOpen = ref(false)
const isSticky = ref(false)

const navClass = computed(() =>
  isSticky.value
    ? 'border-transparent bg-[#1a2b48] text-white shadow-lg'
    : 'border-[#eaedf3] bg-white text-[#1a2b48]',
)

const menuTextClass = computed(() =>
  isSticky.value ? 'text-white' : 'text-[#1a2b48]',
)

const onScroll = () => {
  isSticky.value = window.scrollY > 10
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50">
    <div
      :class="[
        'hidden overflow-hidden border-b border-[#eaedf3] bg-white transition-all duration-300 md:block',
        isSticky ? 'max-h-0 border-transparent py-0 opacity-0' : 'max-h-20 opacity-100',
      ]"
    >
      <div class="mx-auto flex max-w-[1280px] justify-end px-6 py-[10px] xl:px-12">
        <div class="flex items-center gap-3">
          <button
            v-for="action in topbarActions"
            :key="action"
            type="button"
            class="inline-flex items-center justify-center rounded-[3px_3px_6px_6px] bg-[#5191fa] px-3 py-1.5 font-site text-xs font-normal text-white hover:bg-[#3a81f6]"
          >
            {{ action }}
          </button>
        </div>
      </div>
    </div>

    <nav :class="['border-b transition-all duration-300', navClass]">
      <div class="mx-auto flex w-full max-w-[1280px] items-center justify-between px-6 py-0 xl:px-12">
        <div class="hidden min-h-[90px] items-center lg:flex">
          <div
            v-for="group in navGroups"
            :key="group.label"
            class="group relative"
          >
            <button
              type="button"
              :class="['inline-flex items-center gap-1 px-5 py-[35px] font-site text-sm font-semibold uppercase transition-colors', menuTextClass]"
            >
              {{ group.label }}
              <span :class="['text-base', menuTextClass]">⌄</span>
            </button>
            <div class="invisible absolute left-0 top-full z-20 min-w-[200px] bg-white px-5 py-2 opacity-0 shadow-[0_1px_1px_#dbdbdb] transition-all duration-200 group-hover:visible group-hover:opacity-100">
              <a
                v-for="item in group.items"
                :key="item"
                href="#"
                class="block border-b border-[#eee] py-[15px] font-site text-sm text-[#1a2b48] last:border-b-0 hover:text-[#5191fa]"
              >
                {{ item }}
              </a>
            </div>
          </div>
        </div>

        <a href="#" class="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
          <img
            src="http://109.172.31.240/uploads/0000/7/2025/11/20/47778059.png"
            alt="Wild Hunter"
            class="h-12 w-auto sm:h-14"
          />
        </a>

        <a href="#" class="shrink-0 lg:hidden">
          <img
            src="http://109.172.31.240/uploads/0000/7/2025/11/20/47778059.png"
            alt="Wild Hunter"
            class="h-10 w-auto"
          />
        </a>

        <button
          type="button"
          @click="mobileOpen = true"
          :class="['inline-flex h-11 w-11 items-center justify-center lg:hidden', menuTextClass]"
          aria-label="Open menu"
        >
          <span class="text-[32px] leading-none">☰</span>
        </button>

        <div class="hidden min-h-[90px] lg:block lg:w-[120px]" />
      </div>
    </nav>

    <div
      v-if="mobileOpen"
      class="fixed inset-0 z-50 bg-black/30 lg:hidden"
      @click="mobileOpen = false"
    />

    <aside
      :class="[
        'fixed left-0 top-0 z-[60] h-full w-[300px] border-r border-[#1a2b48] bg-white transition-transform duration-300 lg:hidden',
        mobileOpen ? 'translate-x-0' : '-translate-x-[105%]',
      ]"
    >
      <div class="relative border-b border-[#e6e6e6]">
        <button
          type="button"
          @click="mobileOpen = false"
          class="absolute right-3 top-2 text-[34px] leading-none text-white"
          aria-label="Close menu"
        >
          ‹
        </button>
        <div class="bg-[#1a2b48] px-5 py-8 text-center text-white">
          <div class="inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-white text-2xl">
            W
          </div>
        </div>
        <ul class="space-y-2 px-5 py-5 font-site text-[#1a2b48]">
          <li v-for="action in topbarActions" :key="action">
            <a href="#" class="block">{{ action }}</a>
          </li>
        </ul>
      </div>

      <div class="overflow-y-auto">
        <ul class="px-5 py-3 font-site text-[#1a2b48]">
          <li
            v-for="group in navGroups"
            :key="group.label"
            class="border-b border-[#e6e6e6]"
          >
            <div class="flex items-center justify-between py-3">
              <span>{{ group.label }}</span>
              <span class="text-sm">⌄</span>
            </div>
            <ul class="pb-3 pl-4">
              <li v-for="item in group.items" :key="item">
                <a href="#" class="block py-2 text-sm">{{ item }}</a>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </aside>
  </header>
</template>
