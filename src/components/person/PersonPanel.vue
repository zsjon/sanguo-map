<script setup lang="ts">
import { computed } from 'vue'
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import { RouterLink } from 'vue-router'
import PersonPortrait from '@/components/person/PersonPortrait.vue'
import { ALLEGIANCE_BY_ID, PERSON_ROLE_LABEL } from '@/data/allegiances'
import { PLACE_BY_ID } from '@/data/places'
import { journeyStops } from '@/utils/journey'
import { formatLifespan, formatPeriod } from '@/utils/person'
import type { Person } from '@/types/person'

const props = defineProps<{
  person: Person
}>()

const emit = defineEmits<{
  selectPlace: [id: string]
}>()

const base = computed(() => PLACE_BY_ID.get(props.person.base))
const stopCount = computed(() => journeyStops(props.person).length)
const allegiances = computed(() =>
  props.person.allegiances.map((a) => ({ ...ALLEGIANCE_BY_ID[a.id], period: formatPeriod(a) })),
)
</script>

<template>
  <div>
    <div class="flex items-center gap-4">
      <PersonPortrait :person="person" class="size-24 shrink-0 rounded-xl" />
      <div class="min-w-0">
        <div class="text-sm font-bold text-primary">{{ PERSON_ROLE_LABEL[person.role] }}</div>
        <h2 class="mt-1 font-serif text-4xl leading-tight font-black">{{ person.ko }}</h2>
        <div class="font-serif text-xl text-surface-400">{{ person.hanja }}</div>
      </div>
    </div>

    <dl
      class="mt-3 mb-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 border-b border-surface-700 pb-4 text-sm"
    >
      <dt class="text-surface-400">생몰</dt>
      <dd>{{ formatLifespan(person) }}</dd>
      <template v-if="person.origin">
        <dt class="text-surface-400">본관</dt>
        <dd>{{ person.origin }}</dd>
      </template>
      <template v-if="base">
        <dt class="text-surface-400">거점</dt>
        <dd>
          <button
            class="cursor-pointer font-bold text-primary underline-offset-2 hover:underline"
            @click="emit('selectPlace', base.id)"
          >
            {{ base.ko }} {{ base.hanja }}
          </button>
        </dd>
      </template>
    </dl>

    <RouterLink
      v-if="stopCount >= 2"
      v-slot="{ navigate }"
      :to="{ name: 'journey', params: { id: person.id } }"
      custom
    >
      <Button
        :label="`행적 보기 (${stopCount}곳)`"
        severity="secondary"
        size="small"
        class="mb-4"
        @click="navigate"
      />
    </RouterLink>

    <p v-if="person.courtesy" class="mb-2 leading-relaxed">
      자는 {{ person.courtesy.ko }}({{ person.courtesy.hanja }}).
    </p>
    <p class="leading-relaxed">{{ person.bio }}</p>
    <p v-if="person.fictional" class="mt-2 text-sm text-surface-400">
      삼국지연의에서 만들어진 인물입니다.
    </p>

    <h3 class="mt-6 mb-2 text-sm font-bold text-surface-400">소속</h3>
    <ol class="flex flex-col gap-2">
      <li v-for="(a, i) in allegiances" :key="i" class="flex items-center gap-2 text-sm">
        <Tag :value="a.ko" :style="{ background: a.color, color: '#fff' }" />
        <span class="text-surface-400">{{ a.period }}</span>
      </li>
    </ol>
  </div>
</template>
