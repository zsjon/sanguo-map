<script setup lang="ts">
import { ref } from 'vue'
import AutoComplete, {
  type AutoCompleteCompleteEvent,
  type AutoCompleteOptionSelectEvent,
} from 'primevue/autocomplete'
import { searchAll, type SearchGroup, type SearchItem, type SearchKind } from '@/utils/search'

const emit = defineEmits<{
  pick: [kind: SearchKind, id: string]
}>()

const query = ref<string | SearchItem>('')
const suggestions = ref<SearchGroup[]>([])

const search = (e: AutoCompleteCompleteEvent) => {
  suggestions.value = searchAll(e.query)
}

const onSelect = (e: AutoCompleteOptionSelectEvent) => {
  const item = e.value as SearchItem
  emit('pick', item.kind, item.id)
  query.value = ''
}
</script>

<template>
  <AutoComplete
    v-model="query"
    :suggestions="suggestions"
    option-label="title"
    option-group-label="label"
    option-group-children="items"
    placeholder="인물·지명·전투 찾기"
    aria-label="인물, 지명, 전투 찾기"
    :delay="120"
    fluid
    auto-option-focus
    @complete="search"
    @option-select="onSelect"
  >
    <template #optiongroup="{ option }">
      <span class="text-xs font-bold text-primary">{{ option.label }}</span>
    </template>
    <template #option="{ option }">
      <div class="flex w-full min-w-0 items-baseline gap-1.5">
        <span class="font-bold whitespace-nowrap">{{ option.title }}</span>
        <span class="whitespace-nowrap text-surface-400">{{ option.hanja }}</span>
        <span class="ml-auto truncate pl-3 text-xs text-surface-400">{{ option.sub }}</span>
      </div>
    </template>
    <template #empty>
      <span class="text-surface-400">찾는 결과가 없어요</span>
    </template>
  </AutoComplete>
</template>
