<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Resetar Dados</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <h2>Apagar todos os dados</h2>
      <p>Isso vai deletar todos os usuários e informações salvas.</p>

      <ion-button color="danger" expand="block" @click="abrirAlerta">
        Deletar Tudo
      </ion-button>

      <!-- ⚠️ ALERTA DE CONFIRMAÇÃO -->
      <ion-alert
        :is-open="isAlertOpen"
        header="Tem certeza?"
        message="Todos os dados serão apagados permanentemente"
        :buttons="botoes"
        @didDismiss="isAlertOpen = false"
      />

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage, IonHeader, IonToolbar, IonTitle,
  IonContent, IonButton, IonAlert, useIonRouter
} from '@ionic/vue'

import { ref } from 'vue'

const router = useIonRouter()

const isAlertOpen = ref(false)

function abrirAlerta() {
  isAlertOpen.value = true
}

// botões do alerta
const botoes = [
  {
    text: 'Cancelar',
    role: 'cancel'
  },
  {
    text: 'Sim, apagar',
    role: 'destructive',
    handler: () => {
      localStorage.clear()

      alert('Dados apagados com sucesso')

      router.push('/')
    }
  }
]
</script>