<script setup lang="ts">
import { ref } from 'vue'
import Drawer from 'primevue/drawer'
import DetailPanel from '@/components/map/DetailPanel.vue'
import MapCanvas from '@/components/map/MapCanvas.vue'
import MapToolbar from '@/components/map/MapToolbar.vue'
import PersonList from '@/components/person/PersonList.vue'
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

const canvas = ref<InstanceType<typeof MapCanvas> | null>(null)
const peopleDrawer = ref(false)

const pickPlace = (id: string) => {
  selectPlace(id)
  canvas.value?.focusPlace(id)
}

const pickPerson = (id: string) => {
  selectPerson(id)
  canvas.value?.focusPerson(id)
  peopleDrawer.value = false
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
        <PersonList :selected-id="selectedPersonId" @select="pickPerson" />
      </div>
      <MapCanvas
        ref="canvas"
        :mode="mode"
        :selected-place-id="selectedPlaceId"
        :selected-person-id="selectedPersonId"
        :visible-kinds="visibleKinds"
        :show-people="showPeople"
        @select-place="selectPlace"
        @select-person="selectPerson"
      />
      <DetailPanel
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
