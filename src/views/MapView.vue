<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Drawer from 'primevue/drawer'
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
import { useCampaignMode } from '@/composables/campaign/useCampaignMode'
import { useMapState } from '@/composables/map/useMapState'

const {
  mode,
  visibleKinds,
  showPeople,
  selectedPlaceId,
  selectedPersonId,
  selectedPlace,
  selectedPerson,
  selectPlace,
  selectPerson,
} = useMapState()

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

const openPersonFromCampaign = async (id: string) => {
  await router.push({ name: 'map' })
  pickPerson(id)
}
</script>

<template>
  <div class="flex h-full flex-col">
    <MapToolbar
      v-model:mode="mode"
      v-model:visible-kinds="visibleKinds"
      v-model:show-people="showPeople"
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
        @select-place="selectPlace"
        @select-person="selectPerson"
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
        @select-person="openPersonFromCampaign"
      />
      <DetailPanel
        v-else
        :place="selectedPlace"
        :person="selectedPerson"
        @select-place="pickPlace"
        @select-person="pickPerson"
      />
    </main>
    <Drawer v-model:visible="peopleDrawer" header="인물 목록" class="!w-80 max-w-[90vw]">
      <PersonList :selected-id="selectedPersonId" @select="pickPerson" />
    </Drawer>
  </div>
</template>
