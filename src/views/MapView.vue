<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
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
import MapCanvas from '@/components/map/MapCanvas.vue'
import MapToolbar from '@/components/map/MapToolbar.vue'
import PersonList from '@/components/person/PersonList.vue'
import PersonPanel from '@/components/person/PersonPanel.vue'
import { useCampaignMode } from '@/composables/campaign/useCampaignMode'
import { useMapState } from '@/composables/map/useMapState'
import { PERSON_BY_ID } from '@/data/people'

const {
  mode,
  visibleKinds,
  showPeople,
  warlordYear,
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

const pickPlace = (id: string) => {
  selectPlace(id)
  canvas.value?.focusPlace(id)
}

const pickPerson = (id: string) => {
  selectPerson(id)
  canvas.value?.focusPerson(id)
  peopleDrawer.value = false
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
      @pick="pickPlace"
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
        :warlord-year="warlordYear"
        :selected-warlord="selectedWarlord"
        @select-place="selectPlace"
        @select-person="selectPerson"
        @select-warlord="selectWarlord"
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
      </MapCanvas>
      <CampaignStepPanel
        v-if="campaign && step"
        :campaign="campaign"
        :step="step"
        :step-index="stepIndex"
        @select-person="openPersonModal"
      />
      <CampaignCatalog v-else-if="route.name === 'campaigns'" />
      <DetailPanel
        v-else
        :place="selectedPlace"
        :person="selectedPerson"
        :warlord="isWarlordSelection ? { year: warlordYear, faction: selectedWarlord } : undefined"
        @select-place="pickPlace"
        @select-person="pickPerson"
        @select-warlord="selectWarlord"
      />
    </main>
    <Dialog
      :visible="!!modalPerson"
      modal
      dismissable-mask
      header="인물 정보"
      class="w-[28rem] max-w-[92vw]"
      @update:visible="modalPersonId = null"
    >
      <PersonPanel v-if="modalPerson" :person="modalPerson" @select-place="focusPlaceFromModal" />
    </Dialog>
    <Drawer v-model:visible="peopleDrawer" header="인물 목록" class="!w-80 max-w-[90vw]">
      <PersonList :selected-id="selectedPersonId" @select="pickPerson" />
    </Drawer>
  </div>
</template>
