<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Cadastro</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <ion-item>
        <ion-label position="stacked">Nome</ion-label>
        <ion-input v-model="name" />
      </ion-item>

      <ion-item>
        <ion-label position="stacked">Email</ion-label>
        <ion-input v-model="email" />
      </ion-item>

      <ion-item>
        <ion-label position="stacked">Senha</ion-label>
        <ion-input type="password" v-model="senha" />
      </ion-item>

      <ion-button expand="block" @click="salvarPerfil">
        Cadastrar
      </ion-button>

      <ion-alert
        :is-open="isModalOpen"
        header="Sucesso"
        message="Usuário cadastrado"
        :buttons="['OK']"
        @didDismiss="setModalOpen(false)"
      />

      <ion-button expand="block" fill="clear" @click="irLogin">
        Já tem conta? Fazer login
      </ion-button>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage, IonHeader, IonToolbar, IonTitle,
  IonContent, IonItem, IonLabel, IonInput,
  IonButton, IonAlert, useIonRouter
} from '@ionic/vue'

import { ref } from 'vue'
import { useCadastro } from '../composable/useCadastro'

const router = useIonRouter()

const { name, email, senha, cadastrar } = useCadastro()

const isModalOpen = ref(false)

function setModalOpen(state: boolean) {
  isModalOpen.value = state
}

function salvarPerfil() {
  const ok = cadastrar()
  if (ok) {
    router.push('/home')
  }
}

function irLogin() {
  router.push('/login')
}
</script>