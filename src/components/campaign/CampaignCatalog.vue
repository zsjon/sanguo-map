<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ALLEGIANCE_BY_ID } from '@/data/allegiances'
import { useCampaignCatalog } from '@/composables/campaign/useCampaignCatalog'

const { groups, total } = useCampaignCatalog()
</script>

<template>
  <aside class="overflow-auto border-surface-700 max-md:max-h-[34vh] max-md:border-t md:border-l">
    <div class="border-b border-surface-700 p-4">
      <h2 class="font-serif text-2xl font-black">전투 기록</h2>
      <p class="mt-1 text-sm text-surface-400">
        삼국지연의에 나오는 전투 {{ total }}개를 시간순으로 모았어요. 고르면 진군 과정을 단계별로
        재생해요.
      </p>
    </div>
    <section v-for="g in groups" :key="g.title" class="p-2">
      <h3 class="px-3 pt-2 pb-1 text-xs font-bold text-primary">
        {{ g.title }} <span class="font-medium text-surface-400">· {{ g.range }}</span>
      </h3>
      <ol>
        <li v-for="c in g.campaigns" :key="c.id">
          <RouterLink
            :to="{ name: 'campaign', params: { id: c.id } }"
            class="block rounded-lg px-3 py-2 hover:bg-surface-800"
          >
            <div class="flex items-baseline justify-between gap-2 text-xs text-surface-400">
              <span>{{ c.period }}</span>
              <span>{{ c.chapters }}</span>
            </div>
            <div class="font-bold">
              {{ c.ko }}
              <span class="text-sm font-medium text-surface-400">{{ c.hanja }}</span>
            </div>
            <div
              class="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-surface-300"
            >
              <span v-for="s in c.sides" :key="s.faction" class="flex items-center gap-1">
                <span
                  class="size-2 rounded-full"
                  :style="{ background: ALLEGIANCE_BY_ID[s.faction].color }"
                />
                {{ s.label }}
              </span>
              <span class="ml-auto text-surface-500">{{ c.steps.length }}단계</span>
            </div>
          </RouterLink>
        </li>
      </ol>
    </section>
  </aside>
</template>
