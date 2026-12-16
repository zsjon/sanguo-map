<script setup lang="ts">
import { computed } from 'vue'
import { ALLEGIANCE_BY_ID } from '@/data/allegiances'
import { PEOPLE } from '@/data/people'
import { PROVINCE_BY_ID } from '@/data/regions'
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
