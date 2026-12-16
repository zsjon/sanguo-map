<script setup lang="ts">
import { computed } from 'vue'
import { PROVINCE_BY_ID } from '@/data/regions'
import { PLACE_KIND_LABEL } from '@/utils/place'
import type { Place } from '@/types/map'

const props = defineProps<{
  place?: Place
}>()

const province = computed(() => (props.place ? PROVINCE_BY_ID[props.place.province] : undefined))
</script>

<template>
  <aside
    class="overflow-auto border-surface-700 p-5 max-md:max-h-[34vh] max-md:border-t md:border-l"
    aria-live="polite"
  >
    <template v-if="place">
      <div class="text-sm font-bold text-primary">{{ PLACE_KIND_LABEL[place.kind] }}</div>
      <h2 class="mt-1 font-serif text-4xl leading-tight font-black">{{ place.ko }}</h2>
      <div class="font-serif text-xl text-surface-400">{{ place.hanja }}</div>
      <div
        v-if="province"
        class="mt-3 mb-4 border-b border-surface-700 pb-4 text-sm text-surface-400"
      >
        후한 {{ province.ko }}({{ province.hanja }}) 소속
      </div>
      <p class="leading-relaxed">{{ place.note }}</p>
    </template>
    <p v-else class="text-surface-400">지도에서 지명을 눌러 보세요.</p>
    <p class="mt-6 border-t border-surface-700 pt-4 text-sm text-surface-400">
      위치는 오늘날 지명 기준 추정치이며, 주 경계는 군 치소를 바탕으로 근사해 그린 것입니다.
      해안선과 강줄기는 현재 지형입니다.
    </p>
  </aside>
</template>
