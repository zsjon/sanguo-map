<script setup lang="ts">
import { RouterLink } from 'vue-router'
import PersonPortrait from '@/components/person/PersonPortrait.vue'
import { WARLORD_COLOR } from '@/data/warlords'
import type { Campaign } from '@/types/campaign'
import type { AllegianceId, Person } from '@/types/person'
import type { WarlordSnapshot } from '@/types/warlord'

defineProps<{
  year: number
  eraYear: number
  snapshot: WarlordSnapshot
  campaigns: Campaign[]
  deaths: Person[]
}>()

const emit = defineEmits<{
  selectWarlord: [id: AllegianceId]
  selectPerson: [id: string]
}>()
</script>

<template>
  <aside
    class="overflow-auto border-surface-700 p-5 max-md:max-h-[40vh] max-md:border-t md:border-l"
    aria-live="polite"
  >
    <div class="text-sm font-bold text-primary">연표 · {{ year }}년</div>
    <h2 class="mt-1 font-serif text-3xl leading-tight font-black">{{ snapshot.title }}</h2>
    <div class="mt-1 text-xs text-surface-400">세력도 {{ eraYear }}년 기준</div>
    <p class="mt-3 leading-relaxed">{{ snapshot.summary }}</p>

    <template v-if="campaigns.length">
      <h3 class="mt-6 mb-1 text-sm font-bold text-surface-400">이 해의 전투</h3>
      <ol class="-mx-3">
        <li v-for="c in campaigns" :key="c.id">
          <RouterLink
            :to="{ name: 'campaign', params: { id: c.id } }"
            class="block rounded-lg px-3 py-2 hover:bg-surface-800"
          >
            <div class="text-xs text-surface-400">{{ c.period }} · {{ c.chapters }}</div>
            <div class="font-bold">{{ c.ko }} ▶</div>
          </RouterLink>
        </li>
      </ol>
    </template>

    <template v-if="deaths.length">
      <h3 class="mt-6 mb-2 text-sm font-bold text-surface-400">이 해에 세상을 떠난 인물</h3>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="p in deaths"
          :key="p.id"
          type="button"
          class="flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-surface-700 py-1 pr-3 pl-1 text-sm hover:bg-surface-800"
          @click="emit('selectPerson', p.id)"
        >
          <PersonPortrait :person="p" class="size-6 rounded-full" />
          {{ p.ko }}
        </button>
      </div>
    </template>

    <h3 class="mt-6 mb-1 text-sm font-bold text-surface-400">세력</h3>
    <ul class="-mx-3">
      <li v-for="r in snapshot.rulers" :key="r.faction">
        <button
          type="button"
          class="w-full cursor-pointer rounded-lg px-3 py-2 text-left hover:bg-surface-800"
          @click="emit('selectWarlord', r.faction)"
        >
          <div class="flex items-center gap-2 font-bold">
            <span
              class="size-3 shrink-0 rounded-full"
              :style="{ background: WARLORD_COLOR[r.faction] }"
            />
            {{ r.name }}
          </div>
          <div class="text-sm text-surface-300">{{ r.note }}</div>
        </button>
      </li>
    </ul>
  </aside>
</template>
