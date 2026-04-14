<script setup>
import { computed, ref } from 'vue'
import AppButton from './components/AppButton.vue'
import LocationCard from './components/LocationCard.vue'
import OfferCard from './components/OfferCard.vue'
import SearchField from './components/SearchField.vue'
import SectionHeading from './components/SectionHeading.vue'
import TopNav from './components/TopNav.vue'
import IconCommunity from './components/icons/IconCommunity.vue'
import IconBuilding from './components/icons/IconBuilding.vue'
import IconIsland from './components/icons/IconIsland.vue'
import { footerGroups, heroTabs, locations, offers } from './data/content'

const heroImage = 'http://109.172.31.240/uploads/0000/7/2025/11/24/oboi-4.jpg'
const activeHeroTab = ref(heroTabs[0].id)
const currentHeroTab = computed(
  () => heroTabs.find((tab) => tab.id === activeHeroTab.value) ?? heroTabs[0],
)
</script>

<template>
  <div class="min-h-screen bg-surface">
    <TopNav />

    <main>
      <section class="relative overflow-hidden">
        <div class="absolute inset-0">
          <img :src="heroImage" alt="" class="h-full w-full object-cover object-center" />
          <div class="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.2),rgba(0,0,0,0.2))]" />
        </div>

        <div class="relative mx-auto flex min-h-[720px] w-full max-w-[1280px] flex-col px-6 pb-10 pt-[170px] md:pt-[220px] xl:px-12">
          <div class="flex flex-col items-center text-center">
            <p class="font-site text-[14px] font-normal text-white md:text-[57px] md:leading-none">
              Онлайн-платформа для настоящих охотников
            </p>
          </div>

          <div class="mt-[60px] w-full md:mt-[200px] md:-mb-10">
            <div class="flex items-end">
              <button
                v-for="tab in heroTabs"
                :key="tab.id"
                type="button"
                @click="activeHeroTab = tab.id"
                :class="[
                  'inline-flex items-center gap-2 rounded-t-[3px] px-[25px] py-[7px] font-site text-sm',
                  activeHeroTab === tab.id
                    ? 'bg-[#5192fa] text-white'
                    : 'bg-[#1a2b47] text-white',
                ]"
              >
                <IconBuilding v-if="tab.id === 'bases'" />
                <IconIsland v-else />
                {{ tab.label }}
              </button>
            </div>

            <div class="relative bg-white shadow-hero">
              <div class="absolute left-0 top-0 h-[15px] w-[15px] bg-white" />
              <div
                :class="[
                  'grid',
                  currentHeroTab.fields.length === 4
                    ? 'lg:grid-cols-[repeat(4,minmax(0,1fr))_auto]'
                    : 'lg:grid-cols-[repeat(2,minmax(0,1fr))_auto]',
                ]"
              >
                <template v-for="(field, index) in currentHeroTab.fields" :key="`${currentHeroTab.id}-${field.label}`">
                  <div class="min-w-0" :class="index < currentHeroTab.fields.length - 1 ? 'lg:border-r lg:border-[#d7dce3]' : ''">
                    <SearchField v-bind="field" />
                  </div>
                </template>
                <button
                  type="button"
                  class="inline-flex min-h-[88px] items-center justify-center bg-[#5191fa] px-8 font-site text-base font-medium text-white hover:bg-[#3a81f6]"
                  aria-label="Искать"
                >
                  Искать
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="bg-surface px-6 py-0 sm:px-12">
        <div class="mx-auto max-w-[1280px] border-b border-[#f4f4f4] py-[15px]">
          <div class="grid gap-5 md:grid-cols-3">
            <div class="mb-5 flex items-start">
            <img
              src="http://109.172.31.240/uploads/demo/general/icon_global.svg"
              alt=""
              class="mt-[15px] h-12 w-12 shrink-0"
            />
            <div class="ml-[85px] p-[15px] max-md:ml-[60px]">
              <p class="font-site text-[18px] font-medium text-[#1a2b48]">Лучшая подборка</p>
              <p class="font-site text-[13px] text-[#5e6d77]">Только надёжные места</p>
            </div>
            </div>
            <div class="mb-5 flex items-start">
            <img
              src="http://109.172.31.240/uploads/demo/general/icon_price.svg"
              alt=""
              class="mt-[15px] h-12 w-12 shrink-0"
            />
            <div class="ml-[85px] p-[15px] max-md:ml-[60px]">
              <p class="font-site text-[18px] font-medium text-[#1a2b48]">Гарантия лучшей цены</p>
              <p class="font-site text-[13px] text-[#5e6d77]">Без переплат</p>
            </div>
            </div>
            <div class="mb-5 flex items-start">
            <img
              src="http://109.172.31.240/uploads/demo/general/icon_support.svg"
              alt=""
              class="mt-[15px] h-12 w-12 shrink-0"
            />
            <div class="ml-[85px] p-[15px] max-md:ml-[60px]">
              <p class="font-site text-[18px] font-medium text-[#1a2b48]">Поддержка 24/7</p>
              <p class="font-site text-[13px] text-[#5e6d77]">Всегда на связи</p>
            </div>
          </div>
        </div>
        </div>
      </section>

      <section class="bg-surface px-6 py-16 sm:px-12 sm:py-24">
        <div class="mx-auto flex w-full max-w-[1920px] flex-col gap-12">
          <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Curated Selection" title="Best Offers" />
            <a
              href="#"
              class="w-fit border-b-2 border-[rgba(0,37,80,0.2)] pb-1.5 text-base font-semibold text-ink"
            >
              View All Lodges
            </a>
          </div>

          <div class="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            <OfferCard v-for="offer in offers" :key="offer.title" :offer="offer" />
          </div>
        </div>
      </section>

      <section class="bg-surface px-6 py-16 sm:px-12 sm:py-24">
        <div class="mx-auto flex w-full max-w-[1920px] flex-col gap-8 lg:gap-12">
          <SectionHeading
            title="Top Locations"
            :description="[
              'Discover the most untamed regions where tradition meets prestige. From the',
              'misty marshlands to dense taiga forests.',
            ]"
          />

          <div class="grid gap-6 lg:grid-cols-3">
            <LocationCard v-for="location in locations" :key="location.title" :location="location" />
          </div>
        </div>
      </section>

      <section class="bg-surface px-6 py-24 sm:px-12 sm:py-32">
        <div class="mx-auto flex w-full max-w-[768px] flex-col items-center gap-6 text-center">
          <div class="flex h-16 w-16 items-center justify-center rounded-xl bg-mint text-[#426747]">
            <IconCommunity />
          </div>

          <SectionHeading
            align="center"
            title="Our Community"
            :description="[
              'Wild Hunter is more than a booking platform. It’s a guild of dedicated',
              'frontiersmen who value the heritage of the hunt and the preservation of the',
              'wild. Join over 5,000 members worldwide sharing stories, tactics, and unique',
              'expeditions.',
            ]"
          />

          <AppButton variant="ghost">Join the Hunters Club</AppButton>
        </div>
      </section>

      <section class="bg-navy px-6 py-16 text-white sm:px-12 sm:py-24">
        <div class="mx-auto flex w-full max-w-[1920px] flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div class="max-w-[576px] space-y-4">
            <h2 class="font-display text-4xl font-extrabold tracking-[-0.025em] text-white">
              Stay in the Wild
            </h2>
            <div class="space-y-0 text-lg font-medium text-[#81a7e8]">
              <p>Subscribe to receive curated expedition invites and seasonal</p>
              <p>hunting guides directly in your inbox.</p>
            </div>
          </div>

          <form class="flex w-full max-w-[550px] flex-col gap-4 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              class="min-h-[62px] flex-1 rounded border border-[rgba(255,255,255,0.2)] bg-[rgba(251,249,248,0.1)] px-8 text-base text-white placeholder:text-[rgba(255,255,255,0.5)] focus:border-white focus:outline-none"
            />
            <AppButton variant="peach" wide>Subscribe</AppButton>
          </form>
        </div>
      </section>

      <footer class="bg-navyDeep px-6 py-16 sm:px-12 sm:py-24">
        <div class="mx-auto grid w-full max-w-[1920px] gap-12 text-white md:grid-cols-2 xl:grid-cols-4">
          <div class="space-y-6">
            <h3 class="text-xl font-semibold uppercase tracking-[0.1em]">Wild Hunter</h3>
            <div class="space-y-0 text-xs uppercase tracking-[0.1em] text-[#94a3b8]">
              <p>© 2024 Wild Hunter. Curated</p>
              <p>experiences for the modern</p>
              <p>frontiersman.</p>
            </div>
          </div>

          <div
            v-for="group in footerGroups"
            :key="group.heading"
            class="space-y-6"
          >
            <h4 class="text-xs font-semibold uppercase tracking-[0.2em] text-white">
              {{ group.heading }}
            </h4>
            <div class="space-y-4 text-xs uppercase tracking-[0.1em] text-[#94a3b8]">
              <a
                v-for="link in group.links"
                :key="link"
                href="#"
                class="block w-fit hover:text-white"
              >
                {{ link }}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  </div>
</template>
