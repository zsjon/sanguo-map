<script setup lang="ts">
import PlacePanel from '@/components/map/PlacePanel.vue'
import PersonPanel from '@/components/person/PersonPanel.vue'
import WarlordPanel from '@/components/map/WarlordPanel.vue'
import type { Place } from '@/types/map'
import type { AllegianceId, Person } from '@/types/person'
import type { WarlordYear } from '@/types/warlord'

defineProps<{
  place?: Place
  person?: Person
  /** 군웅할거 모드에서 세력을 보고 있을 때 */
  warlord?: { year: WarlordYear; faction: AllegianceId | null }
}>()

const emit = defineEmits<{
  selectPlace: [id: string]
  selectPerson: [id: string]
  selectWarlord: [id: AllegianceId | null]
}>()
</script>

<template>
  <aside
    class="overflow-auto border-surface-700 p-5 max-md:max-h-[40vh] max-md:border-t md:border-l"
    aria-live="polite"
  >
    <PersonPanel
      v-if="person"
      :person="person"
      @select-place="emit('selectPlace', $event)"
      @select-person="emit('selectPerson', $event)"
    />
    <PlacePanel v-else-if="place" :place="place" @select-person="emit('selectPerson', $event)" />
    <WarlordPanel
      v-else-if="warlord"
      :year="warlord.year"
      :faction="warlord.faction"
      @select-warlord="emit('selectWarlord', $event)"
      @select-place="emit('selectPlace', $event)"
      @select-person="emit('selectPerson', $event)"
    />
    <p v-else class="text-surface-400">지도에서 지명이나 인물을 눌러 보세요.</p>
    <p class="mt-6 border-t border-surface-700 pt-4 text-sm text-surface-400">
      위치는 오늘날 지명 기준 추정치이며, 주 경계는 군 치소를 바탕으로 근사해 그린 것입니다.
      해안선과 강줄기는 현재 지형입니다. 인물은 대표 거점에 표시됩니다.
    </p>
  </aside>
</template>
