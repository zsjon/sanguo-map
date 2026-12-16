<script setup lang="ts">
import { computed, useId } from 'vue'
import { getPortraitTraits } from '@/utils/portrait'
import type { Person } from '@/types/person'

const props = defineProps<{
  person: Person
}>()

const t = computed(() => getPortraitTraits(props.person))
const uid = useId()

const FACE = {
  normal:
    'M35,42 C35,26 42,22 50,22 C58,22 65,26 65,42 L65,48 C65,60 58,68 50,68 C42,68 35,60 35,48 Z',
  wide: 'M33,42 C33,26 41,22 50,22 C59,22 67,26 67,42 L67,50 C67,63 59,70 50,70 C41,70 33,63 33,50 Z',
  narrow:
    'M36,42 C36,27 42,23 50,23 C58,23 64,27 64,42 L64,47 C64,58 57,66 50,66 C43,66 36,58 36,47 Z',
}
const BEADS = [30, 34, 38, 62, 66, 70]
const FEATHERS = [-48, -24, 0, 24, 48]
const FEATHER_COLORS = ['#d9a441', '#2f6b5a', '#b3302a']

const shade = (hex: string, amount: number) => {
  const n = parseInt(hex.slice(1), 16)
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) =>
    Math.round(Math.min(255, Math.max(0, v + amount))),
  )
  return `rgb(${c.join(',')})`
}

const metalShadow = computed(() => shade(t.value.metalColor, -25))
const skinShadow = computed(() => shade(t.value.skin, -28))
const isFemale = computed(() => t.value.female)
const coversHair = computed(() =>
  ['helmet', 'lunjin', 'scarf', 'female'].includes(t.value.headwear),
)
</script>

<template>
  <svg viewBox="0 0 100 100" role="img" :aria-label="`${person.ko} 초상`">
    <defs>
      <radialGradient :id="`${uid}-bg`" cx="50%" cy="38%" r="70%">
        <stop offset="0%" :stop-color="shade(t.bgColor, 40)" />
        <stop offset="100%" :stop-color="shade(t.bgColor, -70)" />
      </radialGradient>
      <clipPath :id="`${uid}-clip`">
        <rect width="100" height="100" />
      </clipPath>
    </defs>

    <g :clip-path="`url(#${uid}-clip)`">
      <rect width="100" height="100" :fill="`url(#${uid}-bg)`" />

      <path
        v-if="isFemale"
        d="M32,48 C28,30 36,16 50,16 C64,16 72,30 68,48 C70,58 68,66 64,72 L36,72 C32,66 30,58 32,48 Z"
        :fill="t.hairColor"
      />

      <template v-if="t.outfit === 'armor'">
        <path d="M4,100 C6,82 22,72 40,72 L60,72 C78,72 94,82 96,100 Z" :fill="t.trimColor" />
        <path
          d="M16,100 C18,86 28,78 40,75 L50,80 L60,75 C72,78 82,86 84,100 Z"
          :fill="t.metalColor"
        />
        <path
          d="M30,88 Q50,82 70,88 M28,94 Q50,88 72,94"
          fill="none"
          :stroke="metalShadow"
          stroke-width="1.4"
        />
        <path
          d="M10,100 C10,86 18,78 30,76 C34,82 33,92 29,100 Z M90,100 C90,86 82,78 70,76 C66,82 67,92 71,100 Z"
          :fill="metalShadow"
          :stroke="t.trimColor"
          stroke-width="1.5"
        />
        <path d="M40,74 Q50,81 60,74 L60,79 Q50,86 40,79 Z" fill="#c9a13b" />
      </template>
      <template v-else>
        <path
          d="M10,100 C12,84 24,76 38,73 L50,82 L62,73 C76,76 88,84 90,100 Z"
          :fill="t.robeColor"
        />
        <path d="M40,73 L50,90 L60,73 L56,72 L50,82 L44,72 Z" fill="#e9e2d0" />
        <path d="M61,73 L44,100" :stroke="t.trimColor" stroke-width="3" />
      </template>

      <path d="M44,60 L44,76 Q50,80 56,76 L56,60 Z" :fill="skinShadow" />

      <ellipse
        :cx="34.5"
        :cy="t.longEars ? 50 : 47"
        rx="3"
        :ry="t.longEars ? 8 : 5"
        :fill="t.skin"
      />
      <ellipse
        :cx="65.5"
        :cy="t.longEars ? 50 : 47"
        rx="3"
        :ry="t.longEars ? 8 : 5"
        :fill="t.skin"
      />

      <path :d="FACE[t.face]" :fill="t.skin" />

      <template v-if="isFemale">
        <circle cx="41" cy="52" r="3.2" fill="#e88a8a" opacity="0.3" />
        <circle cx="59" cy="52" r="3.2" fill="#e88a8a" opacity="0.3" />
      </template>
      <path
        v-if="t.elderly"
        d="M43,33.5 Q50,32.5 57,33.5 M44.5,36 Q50,35.2 55.5,36"
        fill="none"
        :stroke="skinShadow"
        stroke-width="0.8"
      />

      <!-- 눈 -->
      <template v-if="t.eyes === 'round'">
        <circle cx="43" cy="44" r="2.7" fill="#f4efe6" />
        <circle cx="57" cy="44" r="2.7" fill="#f4efe6" />
        <circle cx="43" cy="44" r="1.6" :fill="t.eyeColor" />
        <circle cx="57" cy="44" r="1.6" :fill="t.eyeColor" />
      </template>
      <path
        v-else-if="t.eyes === 'gentle'"
        d="M40.5,44.8 Q43,42.6 45.5,44.8 M54.5,44.8 Q57,42.6 59.5,44.8"
        fill="none"
        :stroke="t.eyeColor"
        stroke-width="1.4"
        stroke-linecap="round"
      />
      <path
        v-else-if="t.eyes === 'narrow'"
        d="M40,45 Q43,42.4 46.5,42.8 Q43.5,45.2 40,45 Z M60,45 Q57,42.4 53.5,42.8 Q56.5,45.2 60,45 Z"
        :fill="t.eyeColor"
      />
      <path
        v-else
        d="M40,44 Q43,42 46,44 Q43,45.6 40,44 Z M54,44 Q57,42 60,44 Q57,45.6 54,44 Z"
        :fill="t.eyeColor"
      />
      <template v-if="t.eyePatch">
        <path d="M36,36 L64,41" stroke="#141414" stroke-width="1.2" />
        <ellipse cx="43" cy="44" rx="4.4" ry="3.6" fill="#141414" />
      </template>

      <!-- 눈썹 -->
      <path
        v-if="t.brows === 'fierce'"
        d="M38.5,37.5 L46.5,40.5 M61.5,37.5 L53.5,40.5"
        :stroke="t.hairColor"
        stroke-width="2.2"
        stroke-linecap="round"
      />
      <path
        v-else-if="t.brows === 'soft'"
        d="M39.5,39.6 Q43,37.6 46.5,39.4 M53.5,39.4 Q57,37.6 60.5,39.6"
        fill="none"
        :stroke="t.hairColor"
        stroke-width="1.1"
        stroke-linecap="round"
      />
      <path
        v-else
        d="M39,39.8 L46.5,39 M53.5,39 L61,39.8"
        :stroke="t.hairColor"
        stroke-width="1.8"
        stroke-linecap="round"
      />

      <path
        d="M50,46 Q48.5,51 50,52.5 Q51.5,52.5 52,51.5"
        fill="none"
        :stroke="skinShadow"
        stroke-width="1"
        stroke-linecap="round"
      />
      <path v-if="isFemale" d="M47.6,57.2 Q50,56 52.4,57.2 Q50,59 47.6,57.2 Z" fill="#b8474a" />
      <path
        v-else
        d="M46.5,57.5 Q50,59 53.5,57.5"
        fill="none"
        stroke="#8a4a3a"
        stroke-width="1.1"
        stroke-linecap="round"
      />

      <!-- 수염 -->
      <g v-if="t.beard !== 'none'" :fill="t.beardColor">
        <path
          v-if="t.beard === 'short'"
          d="M37,52 C38,62 44,69.5 50,69.5 C56,69.5 62,62 63,52 C60,60 56,62.5 50,62.5 C44,62.5 40,60 37,52 Z"
        />
        <path
          v-else-if="t.beard === 'spiky'"
          d="M35,48 L33,56 L37,57 L35,64 L40,63 L40,70 L45,67 L47,73 L50,68 L53,73 L55,67 L60,70 L60,63 L65,64 L63,57 L67,56 L65,48 C62,58 57,62.5 50,62.5 C43,62.5 38,58 35,48 Z"
        />
        <path
          v-else-if="t.beard === 'long'"
          d="M39,57 C41,64 45,66.5 50,66.5 C55,66.5 59,64 61,57 C61,72 57,86 50,99 C43,86 39,72 39,57 Z"
        />
        <path
          v-else-if="t.beard === 'longThin'"
          d="M47,60.5 Q50,59.5 53,60.5 L51.6,80 Q50,83 48.4,80 Z"
        />
        <path
          v-else-if="t.beard === 'goatee'"
          d="M47.6,61 Q50,60 52.4,61 L51,68.5 Q50,70.5 49,68.5 Z"
        />
        <path d="M44,55.2 Q47,53 50,54.6 Q53,53 56,55.2 Q53,56 50,56 Q47,56 44,55.2 Z" />
        <path
          v-if="t.beard === 'mustache' || t.beard === 'longThin'"
          d="M44.3,55.4 Q42.6,58 43,61 M55.7,55.4 Q57.4,58 57,61"
          fill="none"
          :stroke="t.beardColor"
          stroke-width="0.9"
          stroke-linecap="round"
        />
        <path
          v-if="t.beard === 'long'"
          d="M46,70 L48,92 M50,68 L50,96 M54,70 L52,92"
          fill="none"
          :stroke="shade(t.beardColor, 40)"
          stroke-width="0.6"
        />
      </g>

      <!-- 머리와 관모 -->
      <template v-if="!coversHair">
        <path
          d="M34,44 C32,26 40,18 50,18 C60,18 68,26 66,44 C64,36 62,30 56,29 C50,31 44,30 40,32 C37,35 35,39 34,44 Z"
          :fill="t.hairColor"
        />
        <circle cx="50" cy="15" r="5.5" :fill="t.hairColor" />
      </template>

      <template v-if="t.headwear === 'crown'">
        <path d="M38,24 L40,12 L60,12 L62,24 Z" fill="#1c1c1c" />
        <rect
          x="27"
          y="9"
          width="46"
          height="3.5"
          fill="#1c1c1c"
          stroke="#c9a13b"
          stroke-width="0.8"
        />
        <g v-for="x in BEADS" :key="x">
          <line :x1="x" y1="12.5" :x2="x" y2="27" stroke="#c9a13b" stroke-width="0.5" />
          <circle :cx="x" cy="17" r="1" fill="#e6c36a" />
          <circle :cx="x" cy="21.5" r="1" fill="#e6c36a" />
          <circle :cx="x" cy="26" r="1" fill="#e6c36a" />
        </g>
      </template>

      <template v-else-if="t.headwear === 'guan'">
        <path d="M41,23 L39,8 Q50,4 61,8 L59,23 Z" fill="#1e1e22" />
        <rect
          x="39"
          y="20.5"
          width="22"
          height="3"
          :fill="person.role === 'ruler' ? '#c9a13b' : '#3a3a40'"
        />
        <path d="M33,16.5 L67,13" stroke="#c9a13b" stroke-width="1.2" stroke-linecap="round" />
      </template>

      <template v-else-if="t.headwear === 'helmet'">
        <path
          d="M31,40 L30,53 L35.5,53 L34.5,40 Z M69,40 L70,53 L64.5,53 L65.5,40 Z"
          :fill="metalShadow"
        />
        <path
          d="M31,40 C30,22 38,12 50,12 C62,12 70,22 69,40 L66,40 C65,32 60,28 50,28 C40,28 35,32 34,40 Z"
          :fill="t.metalColor"
        />
        <path d="M32,34 Q50,26 68,34 L68,37.5 Q50,29.5 32,37.5 Z" :fill="t.trimColor" />
        <path d="M50,12 L50,5" :stroke="t.metalColor" stroke-width="2" />
        <path d="M50,5 C44,2 42,8 46,10 C48,7 52,7 54,10 C58,8 56,2 50,5 Z" fill="#b3302a" />
      </template>

      <template v-else-if="t.headwear === 'pheasant'">
        <path
          d="M44,15 C36,2 22,-3 6,3 M56,15 C64,2 78,-3 94,3"
          fill="none"
          stroke="#7a2a1e"
          stroke-width="2.6"
          stroke-linecap="round"
        />
        <path
          d="M44,15 C36,2 22,-3 6,3 M56,15 C64,2 78,-3 94,3"
          fill="none"
          stroke="#e0b04a"
          stroke-width="1.4"
          stroke-dasharray="3 2.5"
          stroke-linecap="round"
        />
        <path d="M38,26 L40,14 L60,14 L62,26 Z" fill="#c9a13b" />
        <path d="M38,22 L62,22" stroke="#8a6a1e" stroke-width="1" />
        <circle cx="50" cy="18" r="2.2" fill="#b3302a" />
      </template>

      <template v-else-if="t.headwear === 'lunjin'">
        <path
          d="M64,30 C72,36 75,48 71,60 M66,28 C76,32 80,44 78,54"
          fill="none"
          :stroke="t.clothColor"
          stroke-width="2.4"
          stroke-linecap="round"
        />
        <path
          d="M34,37 C33,20 40,11 50,11 C60,11 67,20 66,37 C62,31 56,29 50,29 C44,29 38,31 34,37 Z"
          :fill="t.clothColor"
        />
        <path
          d="M37,26 Q50,20 63,26 M39,20 Q50,15 61,20 M42,15 Q50,12 58,15"
          fill="none"
          :stroke="shade(t.clothColor, 35)"
          stroke-width="0.8"
        />
      </template>

      <template v-else-if="t.headwear === 'scarf'">
        <path d="M66,30 C74,30 79,36 77,43 C74,39 70,37 66,37 Z" :fill="shade(t.clothColor, -25)" />
        <path
          d="M33,39 C32,20 40,14 50,14 C60,14 68,20 67,39 C62,32 56,29.5 50,29.5 C44,29.5 38,32 33,39 Z"
          :fill="t.clothColor"
        />
      </template>

      <template v-else-if="t.headwear === 'feather'">
        <ellipse
          v-for="(a, i) in FEATHERS"
          :key="a"
          cx="50"
          cy="14"
          rx="3"
          ry="11"
          :fill="FEATHER_COLORS[i % FEATHER_COLORS.length]"
          :transform="`rotate(${a} 50 28)`"
        />
        <path d="M33,34 Q50,27 67,34 L67,38.5 Q50,31.5 33,38.5 Z" fill="#b5652a" />
        <circle cx="50" cy="31.5" r="1.8" fill="#e6c36a" />
      </template>

      <template v-else-if="t.headwear === 'daoist'">
        <path d="M45,15 L47,8.5 L53,8.5 L55,15 Z" fill="#6b5a3a" />
        <path d="M41,12 L59,11" stroke="#c9b48a" stroke-width="1" stroke-linecap="round" />
      </template>

      <template v-else-if="t.headwear === 'female'">
        <path
          d="M35,41 C36,26 43,21 50,21 C57,21 64,26 65,41 C60,32 55,28.5 50,28.5 C45,28.5 40,32 35,41 Z"
          :fill="t.hairColor"
        />
        <ellipse cx="50" cy="13" rx="10" ry="6.5" :fill="t.hairColor" />
        <ellipse cx="38" cy="17" rx="5" ry="4.5" :fill="t.hairColor" />
        <path d="M57,11 L75,4" stroke="#c9a13b" stroke-width="1.3" stroke-linecap="round" />
        <circle cx="75" cy="4" r="1.6" fill="#e6c36a" />
        <line x1="72" y1="5" x2="72" y2="12" stroke="#c9a13b" stroke-width="0.5" />
        <circle cx="72" cy="12.5" r="1.1" fill="#b3302a" />
        <circle cx="42" cy="15" r="2.2" fill="#d46a7e" />
      </template>
    </g>
  </svg>
</template>
