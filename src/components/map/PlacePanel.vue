<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ALLEGIANCE_BY_ID } from '@/data/allegiances'
import { PEOPLE } from '@/data/people'
import { PROVINCE_BY_ID } from '@/data/regions'
import { campaignsAtPlace, type PlaceRole } from '@/utils/campaign'
import { PLACE_KIND_LABEL } from '@/utils/place'
import type { Place } from '@/types/map'

const props = defineProps<{
  place: Place
}>()

const emit = defineEmits<{
  selectPerson: [id: string]
}>()

const province = computed(() => PROVINCE_BY_ID[props.place.province])
const people = computed(() =>
  PEOPLE.filter((p) => p.base === props.place.id).map((p) => ({
    ...p,
    color: ALLEGIANCE_BY_ID[p.faction].color,
  })),
)

const ROLE_LABEL: Record<PlaceRole, string> = { main: '주 무대', event: '사건', route: '경유' }
const campaigns = computed(() => campaignsAtPlace(props.place))
</script>

<template>
  <div>
    <div class="text-sm font-bold text-primary">{{ PLACE_KIND_LABEL[place.kind] }}</div>
    <h2 class="mt-1 font-serif text-4xl leading-tight font-black">{{ place.ko }}</h2>
    <div class="font-serif text-xl text-surface-400">{{ place.hanja }}</div>
    <div class="mt-3 mb-4 border-b border-surface-700 pb-4 text-sm text-surface-400">
      후한 {{ province.ko }}({{ province.hanja }}) 소속
    </div>
    <p class="leading-relaxed">{{ place.note }}</p>

    <template v-if="campaigns.length">
      <h3 class="mt-6 mb-2 text-sm font-bold text-surface-400">관련 전투 기록</h3>
      <ol class="-mx-3">
        <li v-for="c in campaigns" :key="c.campaign.id">
          <RouterLink
            :to="{
              name: 'campaign',
              params: { id: c.campaign.id },
              query: { step: c.stepIndex + 1 },
            }"
            class="block rounded-lg px-3 py-2 hover:bg-surface-800"
          >
            <div class="flex items-baseline justify-between gap-2 text-xs text-surface-400">
              <span>{{ c.campaign.period }}</span>
              <span :class="{ 'font-bold text-primary': c.role === 'main' }">
                {{ ROLE_LABEL[c.role] }}
              </span>
            </div>
            <div class="font-bold">{{ c.campaign.ko }}</div>
            <div v-if="c.eventLabel" class="text-sm text-surface-300">
              {{ c.stepIndex + 1 }}단계 · {{ c.eventLabel }}
            </div>
          </RouterLink>
        </li>
      </ol>
    </template>

    <template v-if="people.length">
      <h3 class="mt-6 mb-2 text-sm font-bold text-surface-400">이곳을 거점으로 한 인물</h3>
      <ul class="flex flex-wrap gap-2">
        <li v-for="p in people" :key="p.id">
          <button
            class="flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-surface-700 px-3 text-sm hover:bg-surface-800"
            @click="emit('selectPerson', p.id)"
          >
            <span class="size-2.5 rounded-full" :style="{ background: p.color }" />
            {{ p.ko }}
          </button>
        </li>
      </ul>
    </template>
  </div>
</template>
