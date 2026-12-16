<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import Drawer from 'primevue/drawer'
import CampaignCatalog from '@/components/campaign/CampaignCatalog.vue'
import CampaignArrows from '@/components/campaign/CampaignArrows.vue'
import CampaignEvents from '@/components/campaign/CampaignEvents.vue'
import CampaignSidebar from '@/components/campaign/CampaignSidebar.vue'
import CampaignStepPanel from '@/components/campaign/CampaignStepPanel.vue'
import CampaignTimeline from '@/components/campaign/CampaignTimeline.vue'
import CampaignUnderlay from '@/components/campaign/CampaignUnderlay.vue'
import DetailPanel from '@/components/map/DetailPanel.vue'
import TimelineBar from '@/components/map/TimelineBar.vue'
import TimelineMarkers from '@/components/map/TimelineMarkers.vue'
import TimelinePanel from '@/components/map/TimelinePanel.vue'
import { useTimeline } from '@/composables/map/useTimeline'
import MapCanvas from '@/components/map/MapCanvas.vue'
import MapToolbar from '@/components/map/MapToolbar.vue'
import PersonList from '@/components/person/PersonList.vue'
import PersonPanel from '@/components/person/PersonPanel.vue'
import { useCampaignMode } from '@/composables/campaign/useCampaignMode'
import { useMapState } from '@/composables/map/useMapState'
import { useMediaQuery } from '@/composables/common/useMediaQuery'
import { useMapUrlSync } from '@/composables/map/useMapUrlSync'
import { PERSON_BY_ID } from '@/data/people'
import type { SearchKind } from '@/utils/search'

const {
  mode,
  visibleKinds,
  showPeople,
  warlordYear,
  timelineYear,
  isWarlordSelection,
  selectedWarlord,
  selectWarlord,
  selectedPlaceId,
  selectedPersonId,
  selectedPlace,
  selectedPerson,
  selectPlace,
  selectPerson,
} = useMapState()

const route = useRoute()
const router = useRouter()
const canvas = ref<InstanceType<typeof MapCanvas> | null>(null)
const peopleDrawer = ref(false)

const {
  campaign,
  step,
  steps,
  stepIndex,
  progress,
  playing,
  speed,
  territory,
  arrows,
  events,
  ancientRivers,
  riverLabels,
  goTo,
  next,
  prev,
  togglePlay,
  pause,
} = useCampaignMode(canvas)

const isTimeline = computed(() => !campaign.value && mode.value === 'timeline')
const timeline = useTimeline(timelineYear)
const openCampaign = (id: string) => {
  timeline.stop()
  router.push({ name: 'campaign', params: { id } })
}

const pickPlace = (id: string) => {
  selectPlace(id)
  canvas.value?.focusPlace(id)
}

const pickPerson = (id: string) => {
  selectPerson(id)
  canvas.value?.focusPerson(id)
  peopleDrawer.value = false
}

useMapUrlSync(
  {
    mode,
    warlordYear,
    timelineYear,
    selectedPlaceId,
    selectedPersonId,
    selectedWarlord,
    selectPlace,
    selectPerson,
    selectWarlord,
  },
  (target) =>
    target.kind === 'person'
      ? canvas.value?.focusPerson(target.id)
      : canvas.value?.focusPlace(target.id),
)

// 휴대폰에서는 하단 정보 시트를 접어 지도를 넓게 볼 수 있게 한다
const isMobile = useMediaQuery('(max-width: 767px)')
const sheetOpen = ref(true)
watch(
  () => [
    selectedPlaceId.value,
    selectedPersonId.value,
    selectedWarlord.value,
    route.name,
    stepIndex.value,
  ],
  () => (sheetOpen.value = true),
)

const pickSearch = (kind: SearchKind, id: string) => {
  if (kind === 'person') pickPerson(id)
  else if (kind === 'place') pickPlace(id)
  else router.push({ name: 'campaign', params: { id } })
}

// 전역 재생 중에는 재생을 멈추고 인물 정보를 모달로 띄운다
const modalPersonId = ref<string | null>(null)
const modalPerson = computed(() =>
  modalPersonId.value ? PERSON_BY_ID.get(modalPersonId.value) : undefined,
)
const openPersonModal = (id: string) => {
  pause()
  modalPersonId.value = id
}
const focusPlaceFromModal = (id: string) => {
  modalPersonId.value = null
  canvas.value?.focusPlace(id)
}
</script>

<template>
  <div class="flex h-full flex-col">
    <MapToolbar
      v-model:mode="mode"
      v-model:visible-kinds="visibleKinds"
      v-model:show-people="showPeople"
      v-model:warlord-year="warlordYear"
      @pick="pickSearch"
      @open-people="peopleDrawer = true"
    />
    <main
      class="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)_auto] md:grid-cols-[minmax(0,1fr)_320px] md:grid-rows-1 lg:grid-cols-[260px_minmax(0,1fr)_320px]"
    >
      <div class="hidden min-h-0 border-r border-surface-700 lg:block">
        <CampaignSidebar
          v-if="campaign"
          :campaign="campaign"
          :step-index="stepIndex"
          @go-to="goTo"
        />
        <PersonList v-else :selected-id="selectedPersonId" @select="pickPerson" />
      </div>
      <MapCanvas
        ref="canvas"
        :mode="campaign ? 'han' : mode"
        :selected-place-id="campaign ? null : selectedPlaceId"
        :selected-person-id="campaign ? null : selectedPersonId"
        :visible-kinds="visibleKinds"
        :show-people="showPeople && !campaign"
        :warlord-year="isTimeline ? timeline.eraYear.value : warlordYear"
        :selected-warlord="selectedWarlord"
        :people-year="isTimeline ? timelineYear : null"
        @select-place="selectPlace"
        @select-person="selectPerson"
        @select-warlord="selectWarlord"
        @open-campaign="openCampaign"
      >
        <template v-if="campaign" #underlay>
          <CampaignUnderlay :territory="territory" :ancient-rivers="ancientRivers" />
        </template>
        <template v-if="campaign" #overlay>
          <CampaignArrows :arrows="arrows" :river-labels="riverLabels" />
        </template>
        <template v-if="campaign" #top>
          <CampaignEvents :events="events" />
        </template>
        <template v-else-if="isTimeline" #top="{ view }">
          <TimelineMarkers :view="view" :campaigns="timeline.campaigns.value" />
        </template>
        <Button
          v-if="isMobile"
          :label="sheetOpen ? '정보 접기 ▾' : '정보 보기 ▴'"
          severity="secondary"
          size="small"
          class="absolute top-2 right-2"
          @click="sheetOpen = !sheetOpen"
        />
        <CampaignTimeline
          v-if="campaign"
          v-model:speed="speed"
          :steps="steps"
          :step-index="stepIndex"
          :progress="progress"
          :playing="playing"
          @go-to="goTo"
          @prev="prev"
          @next="next"
          @toggle-play="togglePlay"
        />
        <TimelineBar
          v-else-if="isTimeline"
          v-model:year="timelineYear"
          :playing="timeline.playing.value"
          :era-title="timeline.snapshot.value.title"
          @toggle-play="timeline.togglePlay"
          @step="timeline.step"
        />
      </MapCanvas>
      <template v-if="!isMobile || sheetOpen">
        <CampaignStepPanel
          v-if="campaign && step"
          :campaign="campaign"
          :step="step"
          :step-index="stepIndex"
          @select-person="openPersonModal"
        />
        <CampaignCatalog v-else-if="route.name === 'campaigns'" />
        <TimelinePanel
          v-else-if="isTimeline && isWarlordSelection && !selectedWarlord"
          :year="timelineYear"
          :era-year="timeline.eraYear.value"
          :snapshot="timeline.snapshot.value"
          :campaigns="timeline.campaigns.value"
          :deaths="timeline.deaths.value"
          @select-warlord="selectWarlord"
          @select-person="pickPerson"
        />
        <DetailPanel
          v-else
          :place="selectedPlace"
          :person="selectedPerson"
          :warlord="
            isWarlordSelection
              ? {
                  year: isTimeline ? timeline.eraYear.value : warlordYear,
                  faction: selectedWarlord,
                }
              : undefined
          "
          @select-place="pickPlace"
          @select-person="pickPerson"
          @select-warlord="selectWarlord"
        />
      </template>
    </main>
    <Dialog
      :visible="!!modalPerson"
      modal
      dismissable-mask
      header="인물 정보"
      class="w-[28rem] max-w-[92vw]"
      @update:visible="modalPersonId = null"
    >
      <PersonPanel
        v-if="modalPerson"
        :person="modalPerson"
        @select-place="focusPlaceFromModal"
        @select-person="openPersonModal"
      />
    </Dialog>
    <Drawer v-model:visible="peopleDrawer" header="인물 목록" class="!w-80 max-w-[90vw]">
      <PersonList :selected-id="selectedPersonId" @select="pickPerson" />
    </Drawer>
  </div>
</template>
