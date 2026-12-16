<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import PersonPortrait from '@/components/person/PersonPortrait.vue'
import { CAMPAIGN_BY_ID } from '@/data/campaigns'
import { PERSON_BY_ID } from '@/data/people'
import type { Campaign, CampaignStep } from '@/types/campaign'
import type { Person } from '@/types/person'

const props = defineProps<{
  campaign: Campaign
  step: CampaignStep
  stepIndex: number
}>()

const emit = defineEmits<{
  selectPerson: [id: string]
}>()

const linkedCampaign = computed(() =>
  props.step.campaignId ? CAMPAIGN_BY_ID.get(props.step.campaignId) : undefined,
)
const people = computed(() =>
  (props.step.people ?? []).map((id) => PERSON_BY_ID.get(id)).filter((p): p is Person => !!p),
)
</script>

<template>
  <aside
    class="overflow-auto border-surface-700 p-5 max-md:max-h-[40vh] max-md:border-t md:border-l"
    aria-live="polite"
  >
    <div class="text-sm font-bold text-primary">
      {{ stepIndex + 1 }} / {{ campaign.steps.length }} · {{ step.date }}
    </div>
    <h2 class="mt-1 font-serif text-2xl leading-snug font-black">{{ step.title }}</h2>
    <div v-if="step.chapter" class="mt-1 text-sm text-surface-400">{{ step.chapter }}</div>

    <p class="mt-4 leading-relaxed">{{ step.summary }}</p>
    <RouterLink
      v-if="linkedCampaign"
      :to="{ name: 'campaign', params: { id: linkedCampaign.id } }"
      class="mt-3 inline-block rounded-lg border border-surface-700 px-3 py-2 text-sm hover:bg-surface-800"
    >
      <span class="text-surface-400">전투 기록</span>
      <span class="ml-1 font-bold">{{ linkedCampaign.ko }} ▶</span>
    </RouterLink>

    <template v-if="people.length">
      <h3 class="mt-5 mb-2 text-sm font-bold text-surface-400">등장 인물</h3>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="p in people"
          :key="p.id"
          type="button"
          class="flex cursor-pointer items-center gap-1.5 rounded-full border border-surface-700 py-1 pr-3 pl-1 text-sm hover:border-primary"
          @click="emit('selectPerson', p.id)"
        >
          <PersonPortrait :person="p" class="size-6 rounded-full" />
          {{ p.ko }}
        </button>
      </div>
    </template>

    <template v-if="step.notes?.length">
      <h3 class="mt-6 mb-2 text-sm font-bold text-surface-400">연의와 정사</h3>
      <div class="flex flex-col gap-3">
        <section
          v-for="n in step.notes"
          :key="n.topic"
          class="rounded-lg border border-surface-700 p-3 text-sm"
        >
          <h4 class="mb-2 font-bold">{{ n.topic }}</h4>
          <p class="leading-relaxed">
            <span class="mr-1 rounded bg-primary/20 px-1.5 py-0.5 text-xs font-bold text-primary"
              >연의</span
            >
            {{ n.novel }}
          </p>
          <p class="mt-2 leading-relaxed text-surface-300">
            <span class="mr-1 rounded bg-surface-700 px-1.5 py-0.5 text-xs font-bold">정사</span>
            {{ n.history }}
          </p>
        </section>
      </div>
    </template>
  </aside>
</template>
