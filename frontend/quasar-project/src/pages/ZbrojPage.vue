<template>
  <q-page padding>
    <q-input label="Unesite prvi broj" class="prvi"></q-input>
    <q-input label="Unesite drugi broj" class="drugi"></q-input>
    <q-btn color="white" text-color="black" label="Zbroji" @click="zbroji()" />
  </q-page>
</template>

<script setup>
import {ref} from 'vue';
const prvi = ref()
const drugi = ref()
function zbroji(){
  const rezultat = prvi.value() + drugi.value()
  console.log(rezultat)
}
</script>
