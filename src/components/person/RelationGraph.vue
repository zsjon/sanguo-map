<script setup lang="ts">
import { nextTick, ref, toRef, watch } from 'vue'
import Button from 'primevue/button'
import PersonPortrait from '@/components/person/PersonPortrait.vue'
import { GRAPH_SIZE, useRelationGraph } from '@/composables/person/useRelationGraph'
import { RELATION_KIND_META } from '@/utils/relation'

const props = defineProps<{
  personId: string
}>()

const emit = defineEmits<{
  showOnMap: [id: string]
}>()

const { center, canGoBack, kindCounts, nodes, focused, recenter, back, toggleKind, focus } =
  useRelationGraph(toRef(props, 'personId'))

const C = GRAPH_SIZE / 2

// 좁은 화면에서는 관계도를 가로로 스크롤하므로 항상 가운데부터 보여준다
const scroller = ref<HTMLElement | null>(null)
watch(
  () => center.value?.id,
  async () => {
    await nextTick()
    const el = scroller.value
    if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2
  },
  { immediate: true },
)
const DASHED = new Set(['rival', 'betrayed', 'killed'])
</script>

<template>
  <div v-if="center" class="flex flex-col gap-3">
    <div class="flex flex-wrap items-center gap-2">
      <Button
        v-if="canGoBack"
        label="◀ 이전"
        severity="secondary"
        size="small"
        text
        @click="back"
      />
      <h3 class="font-serif text-2xl font-black">
        {{ center.ko }} <span class="text-lg text-surface-400">{{ center.hanja }}</span>
      </h3>
      <Button
        label="지도에서 보기"
        severity="secondary"
        size="small"
        class="ml-auto"
        @click="emit('showOnMap', center.id)"
      />
    </div>

    <div class="flex flex-wrap gap-1.5" role="group" aria-label="관계 종류">
      <button
        v-for="k in kindCounts"
        :key="k.kind"
        class="flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs"
        :class="k.hidden ? 'border-surface-700 text-surface-500' : 'border-surface-600'"
        :aria-pressed="!k.hidden"
        @click="toggleKind(k.kind)"
      >
        <span
          class="size-2.5 rounded-full"
          :style="{
            background: k.hidden ? 'transparent' : k.color,
            border: `2px solid ${k.color}`,
          }"
        />
        {{ k.label }} {{ k.count }}
      </button>
      <span v-if="kindCounts.some((k) => k.hidden)" class="self-center text-xs text-surface-400">
        꺼진 관계는 눌러서 켤 수 있어요
      </span>
    </div>

    <div ref="scroller" class="overflow-x-auto">
      <svg
        :viewBox="`-80 -24 ${GRAPH_SIZE + 160} ${GRAPH_SIZE + 48}`"
        class="w-full min-w-[44rem] select-none"
        role="img"
        :aria-label="`${center.ko}의 관계도`"
        @click.self="focus(null)"
      >
        <line
          v-for="n in nodes"
          :key="`l-${n.person.id}`"
          :x1="C"
          :y1="C"
          :x2="n.x"
          :y2="n.y"
          :stroke="n.color"
          :stroke-width="focused?.person.id === n.person.id ? 3.5 : 1.6"
          :stroke-dasharray="DASHED.has(n.kind) ? '6 5' : undefined"
          :opacity="focused && focused.person.id !== n.person.id ? 0.25 : 0.85"
        />

        <g
          v-for="n in nodes"
          :key="n.person.id"
          class="cursor-pointer"
          :opacity="focused && focused.person.id !== n.person.id ? 0.55 : 1"
          @click="focus(n.person.id)"
          @dblclick="recenter(n.person.id)"
        >
          <circle :cx="n.x" :cy="n.y" r="23" fill="#1c2a33" :stroke="n.color" stroke-width="3" />
          <PersonPortrait
            :person="n.person"
            :x="n.x - 20"
            :y="n.y - 20"
            width="40"
            height="40"
            class="portrait"
          />
          <text :x="n.nameX" :y="n.nameY" :text-anchor="n.anchor" class="name">
            {{ n.person.ko }}
          </text>
          <text :x="n.nameX" :y="n.relY" :text-anchor="n.anchor" class="rel" :fill="n.color">
            {{ n.relations.map((r) => r.label).join('·') }}
          </text>
        </g>

        <g>
          <circle :cx="C" :cy="C" r="44" fill="#1c2a33" stroke="#f0c75e" stroke-width="4" />
          <PersonPortrait
            :person="center"
            :x="C - 40"
            :y="C - 40"
            width="80"
            height="80"
            class="portrait"
          />
          <text :x="C" :y="C + 66" text-anchor="middle" class="name center">{{ center.ko }}</text>
        </g>
      </svg>
    </div>

    <div class="min-h-24 rounded-lg border border-surface-700 p-3 text-sm">
      <template v-if="focused">
        <div class="mb-1 flex items-center gap-2">
          <span class="font-bold">{{ focused.person.ko }}</span>
          <span class="text-surface-400">{{ focused.person.hanja }}</span>
          <Button
            label="중심으로 보기"
            size="small"
            text
            class="ml-auto"
            @click="recenter(focused.person.id)"
          />
        </div>
        <p v-for="(r, i) in focused.relations" :key="i" class="leading-relaxed">
          <span class="font-bold" :style="{ color: RELATION_KIND_META[r.kind].color }">
            {{ r.label }}
          </span>
          <span v-if="r.note" class="text-surface-300"> · {{ r.note }}</span>
        </p>
      </template>
      <p v-else class="text-surface-400">
        인물을 누르면 관계 설명이 나오고, 두 번 누르면 그 인물을 중심으로 관계도가 바뀌어요.
      </p>
    </div>
  </div>
</template>

<style scoped>
/* SVG 텍스트 정렬과 외곽선은 유틸리티로 표현이 어려워 CSS로 둔다 */
.portrait {
  clip-path: circle(50%);
}
.name {
  fill: #f3ead7;
  font-size: 13px;
  font-weight: 700;
  paint-order: stroke;
  stroke: #10181e;
  stroke-width: 3px;
}
.name.center {
  font-size: 18px;
}
.rel {
  font-size: 11px;
  font-weight: 700;
  paint-order: stroke;
  stroke: #10181e;
  stroke-width: 3px;
}
</style>
