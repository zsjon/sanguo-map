<script setup lang="ts">
import { ref } from 'vue'
import AutoComplete, {
  type AutoCompleteCompleteEvent,
  type AutoCompleteOptionSelectEvent,
} from 'primevue/autocomplete'
import { PLACES } from '@/data/places'
import { PLACE_KIND_LABEL } from '@/utils/place'
import type { Place } from '@/types/map'

const emit = defineEmits<{
  pick: [id: string]
}>()

const query = ref<string | Place>('')
const suggestions = ref<Place[]>([])

const search = (e: AutoCompleteCompleteEvent) => {
  const q = e.query.trim()
  suggestions.value = PLACES.filter((p) => p.ko.includes(q) || p.hanja.includes(q)).slice(0, 8)
}

const onSelect = (e: AutoCompleteOptionSelectEvent) => {
  emit('pick', (e.value as Place).id)
  query.value = ''
}
</script>

<template>
  <AutoComplete
    v-model="query"
    :suggestions="suggestions"
    option-label="ko"
    placeholder="지명 찾기 (예: 적벽)"
    aria-label="지명 찾기"
    fluid
    @complete="search"
    @option-select="onSelect"
  >
    <template #option="{ option }">
      <span class="font-bold">{{ option.ko }}</span>
      <span class="ml-1 text-surface-400">{{ option.hanja }}</span>
      <span class="ml-auto pl-3 text-sm text-surface-400">{{
        PLACE_KIND_LABEL[option.kind as Place['kind']]
      }}</span>
    </template>
  </AutoComplete>
</template>
