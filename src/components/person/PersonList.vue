<script setup lang="ts">
import { computed } from 'vue'
import Listbox from 'primevue/listbox'
import PersonPortrait from '@/components/person/PersonPortrait.vue'
import { ALLEGIANCES } from '@/data/allegiances'
import { PEOPLE } from '@/data/people'
import type { Person } from '@/types/person'

defineProps<{
  selectedId: string | null
}>()

const emit = defineEmits<{
  select: [id: string]
}>()

const GROUPS = ALLEGIANCES.map((a) => ({
  label: a.ko,
  color: a.color,
  items: PEOPLE.filter((p) => p.faction === a.id),
})).filter((g) => g.items.length)

const onChange = (value: string | null) => {
  if (value) emit('select', value)
}

const lifespan = (p: Person) => (p.born || p.died ? `${p.born ?? '?'}~${p.died ?? '?'}` : '')
const total = computed(() => PEOPLE.length)
</script>

<template>
  <Listbox
    :model-value="selectedId"
    :options="GROUPS"
    option-group-label="label"
    option-group-children="items"
    option-label="ko"
    option-value="id"
    :filter-fields="['ko', 'hanja']"
    filter
    filter-placeholder="인물 찾기 (예: 관우, 關羽)"
    :aria-label="`인물 목록 ${total}명`"
    fluid
    class="h-full"
    :pt="{
      root: { class: 'flex h-full flex-col rounded-none border-0' },
      listContainer: { class: 'flex-1 !max-h-none' },
    }"
    @update:model-value="onChange"
  >
    <template #optiongroup="{ option }">
      <div class="flex items-center gap-2">
        <span class="size-2.5 rounded-full" :style="{ background: option.color }" />
        <span>{{ option.label }}</span>
        <span class="ml-auto text-xs text-surface-400">{{ option.items.length }}</span>
      </div>
    </template>
    <template #option="{ option }">
      <div class="flex w-full items-center gap-2">
        <PersonPortrait :person="option" class="size-8 shrink-0 rounded-md" />
        <span class="font-bold">{{ option.ko }}</span>
        <span class="font-serif text-sm text-surface-400">{{ option.hanja }}</span>
        <span class="ml-auto text-xs text-surface-400">{{ lifespan(option) }}</span>
      </div>
    </template>
  </Listbox>
</template>
