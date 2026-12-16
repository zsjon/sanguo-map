<script setup lang="ts">
import { computed } from 'vue'
import Button from 'primevue/button'
import SelectButton from 'primevue/selectbutton'
import ToggleButton from 'primevue/togglebutton'
import { RouterLink, useRoute } from 'vue-router'
import GlobalSearch from '@/components/map/GlobalSearch.vue'
import ShareLinkButton from '@/components/common/ShareLinkButton.vue'
import { WARLORD_YEARS } from '@/data/warlords'
import type { MapMode, PlaceKind } from '@/types/map'
import type { WarlordYear } from '@/types/warlord'
import type { SearchKind } from '@/utils/search'

const mode = defineModel<MapMode>('mode', { required: true })
const visibleKinds = defineModel<Record<PlaceKind, boolean>>('visibleKinds', { required: true })
const showPeople = defineModel<boolean>('showPeople', { required: true })
const warlordYear = defineModel<WarlordYear>('warlordYear', { required: true })

const emit = defineEmits<{
  pick: [kind: SearchKind, id: string]
  openPeople: []
}>()

const route = useRoute()
const isMap = computed(() => route.name === 'map')

const MODE_OPTIONS: { label: string; value: MapMode }[] = [
  { label: '후한 13주', value: 'han' },
  { label: '삼국 정립', value: 'threeKingdoms' },
  { label: '군웅할거', value: 'warlords' },
  { label: '연표', value: 'timeline' },
]
const YEAR_OPTIONS = WARLORD_YEARS.map((y) => ({ label: `${y}`, value: y }))
</script>

<template>
  <header
    class="flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-surface-700 px-4 py-3 lg:px-6"
  >
    <h1 class="font-serif text-3xl leading-none font-black">
      삼국지 시대 지도
      <small class="mt-1 block font-sans text-sm font-medium text-surface-400">
        황건적의 난(184)부터 오의 멸망(280)까지 · 삼국지연의 기준
      </small>
    </h1>
    <div class="flex w-full flex-wrap items-center gap-2 md:ml-auto md:w-auto">
      <RouterLink
        v-if="route.name === 'campaign'"
        v-slot="{ navigate }"
        :to="{ name: 'campaigns' }"
        custom
      >
        <Button label="◀ 전투 목록" @click="navigate" />
      </RouterLink>
      <RouterLink
        v-slot="{ navigate }"
        :to="isMap ? { name: 'campaigns' } : { name: 'map' }"
        custom
      >
        <Button
          :label="isMap ? '전투 기록' : '지도로 돌아가기'"
          :severity="isMap ? undefined : 'secondary'"
          @click="navigate"
        />
      </RouterLink>
      <template v-if="isMap">
        <SelectButton
          v-model="mode"
          :options="MODE_OPTIONS"
          option-label="label"
          option-value="value"
          :allow-empty="false"
        />
        <SelectButton
          v-if="mode === 'warlords'"
          v-model="warlordYear"
          :options="YEAR_OPTIONS"
          option-label="label"
          option-value="value"
          :allow-empty="false"
          aria-label="군웅할거 시점"
        />
        <ToggleButton v-model="visibleKinds.city" on-label="도시" off-label="도시" />
        <ToggleButton
          v-model="visibleKinds.battle"
          on-label="전투지·관문"
          off-label="전투지·관문"
        />
        <ToggleButton v-model="showPeople" on-label="인물" off-label="인물" />
        <Button
          label="인물 목록"
          severity="secondary"
          class="lg:hidden"
          @click="emit('openPeople')"
        />
        <div class="w-full md:w-64">
          <GlobalSearch @pick="(kind, id) => emit('pick', kind, id)" />
        </div>
      </template>
      <ShareLinkButton />
    </div>
  </header>
</template>
