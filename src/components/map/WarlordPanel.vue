<script setup lang="ts">
import { toRef } from 'vue'
import { RouterLink } from 'vue-router'
import PersonPortrait from '@/components/person/PersonPortrait.vue'
import { useWarlordDetail } from '@/composables/map/useWarlordDetail'
import type { AllegianceId } from '@/types/person'
import type { WarlordYear } from '@/types/warlord'

const props = defineProps<{
  year: WarlordYear
  faction: AllegianceId | null
}>()

const emit = defineEmits<{
  selectWarlord: [id: AllegianceId | null]
  selectPlace: [id: string]
  selectPerson: [id: string]
}>()

const { snapshot, detail, color } = useWarlordDetail(toRef(props, 'year'), toRef(props, 'faction'))
</script>

<template>
  <div v-if="detail">
    <button
      type="button"
      class="mb-3 cursor-pointer text-xs text-surface-400 hover:text-primary"
      @click="emit('selectWarlord', null)"
    >
      ◀ {{ year }}년 전체 보기
    </button>
    <div class="flex items-center gap-2 text-sm font-bold text-primary">
      <span class="size-3 rounded-full" :style="{ background: detail.color }" />
      {{ year }}년 · {{ snapshot.title }}
    </div>
    <h2 class="mt-1 font-serif text-4xl leading-tight font-black">{{ detail.name }}</h2>
    <p class="mt-3 leading-relaxed">{{ detail.note }}</p>

    <dl
      v-if="detail.leader || detail.capital"
      class="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm"
    >
      <template v-if="detail.leader">
        <dt class="text-surface-400">군주</dt>
        <dd>
          <button
            type="button"
            class="flex cursor-pointer items-center gap-1.5 font-bold text-primary hover:underline"
            @click="emit('selectPerson', detail.leader.id)"
          >
            <PersonPortrait :person="detail.leader" class="size-6 rounded-full" />
            {{ detail.leader.ko }}
          </button>
        </dd>
      </template>
      <template v-if="detail.capital">
        <dt class="text-surface-400">본거지</dt>
        <dd>
          <button
            type="button"
            class="cursor-pointer font-bold text-primary hover:underline"
            @click="emit('selectPlace', detail.capital.id)"
          >
            {{ detail.capital.ko }} {{ detail.capital.hanja }}
          </button>
        </dd>
      </template>
    </dl>

    <template v-if="detail.members.length">
      <h3 class="mt-6 mb-2 text-sm font-bold text-surface-400">
        이 시기 소속 인물 {{ detail.members.length }}명
      </h3>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="p in detail.members"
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

    <template v-if="detail.campaigns.length">
      <h3 class="mt-6 mb-2 text-sm font-bold text-surface-400">관련 전투 기록</h3>
      <ol class="-mx-3">
        <li v-for="c in detail.campaigns" :key="c.id">
          <RouterLink
            :to="{ name: 'campaign', params: { id: c.id } }"
            class="block rounded-lg px-3 py-2 hover:bg-surface-800"
          >
            <div class="text-xs text-surface-400">{{ c.period }}</div>
            <div class="font-bold">{{ c.ko }}</div>
          </RouterLink>
        </li>
      </ol>
    </template>
  </div>

  <div v-else>
    <div class="text-sm font-bold text-primary">군웅할거 · {{ year }}년</div>
    <h2 class="mt-1 font-serif text-3xl leading-tight font-black">{{ snapshot.title }}</h2>
    <p class="mt-3 leading-relaxed">{{ snapshot.summary }}</p>
    <h3 class="mt-6 mb-1 text-sm font-bold text-surface-400">세력</h3>
    <ul class="-mx-3">
      <li v-for="r in snapshot.rulers" :key="r.faction">
        <button
          type="button"
          class="w-full cursor-pointer rounded-lg px-3 py-2 text-left hover:bg-surface-800"
          @click="emit('selectWarlord', r.faction)"
        >
          <div class="flex items-center gap-2 font-bold">
            <span class="size-3 shrink-0 rounded-full" :style="{ background: color(r.faction) }" />
            {{ r.name }}
          </div>
          <div class="text-sm text-surface-300">{{ r.note }}</div>
        </button>
      </li>
    </ul>
  </div>
</template>
