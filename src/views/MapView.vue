<script setup lang="ts">
import { ref } from 'vue'
import MapCanvas from '@/components/map/MapCanvas.vue'
import MapToolbar from '@/components/map/MapToolbar.vue'
import PlacePanel from '@/components/map/PlacePanel.vue'
import { useMapState } from '@/composables/map/useMapState'

const { mode, selectedId, visibleKinds, selectedPlace, select } = useMapState()
const canvas = ref<InstanceType<typeof MapCanvas> | null>(null)

const pickFromSearch = (id: string) => {
  select(id)
  canvas.value?.focusPlace(id)
}
</script>

<template>
  <div class="flex h-full flex-col">
    <MapToolbar v-model:mode="mode" v-model:visible-kinds="visibleKinds" @pick="pickFromSearch" />
    <main
      class="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)_auto] md:grid-cols-[minmax(0,1fr)_320px] md:grid-rows-1"
    >
      <MapCanvas
        ref="canvas"
        :mode="mode"
        :selected-id="selectedId"
        :visible-kinds="visibleKinds"
        @select="select"
      />
      <PlacePanel :place="selectedPlace" />
    </main>
  </div>
</template>
