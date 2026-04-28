<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Login</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <ion-item>
        <ion-label position="stacked">Email</ion-label>
        <ion-input v-model="emailLogin" />
      </ion-item>

      <ion-item>
        <ion-label position="stacked">Senha</ion-label>
        <ion-input type="password" v-model="senhaLogin" />
      </ion-item>

      <ion-button expand="block" @click="fazerLogin">
        Entrar
      </ion-button>
      <ion-button expand="block" fill="clear" @click="irCadastro">
        Criar conta
      </ion-button>
      <ion-button expand="block" fill="clear" @click="trocarSenha">
        É BURRO E ESQUECEU A SENHA? 
      </ion-button>

      <ion-alert
        :is-open="isAlertOpen"
        :header="mensagem"
        :buttons="['OK']"
        @didDismiss="isAlertOpen = false"
      />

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

const emailLogin = ref('')
const senhaLogin = ref('')

const { login } = useCadastro()

const isAlertOpen = ref(false)
const mensagem = ref('')

function fazerLogin() {
  const ok = login(emailLogin.value, senhaLogin.value)

  if (ok) {
    mensagem.value = 'Login realizado com sucesso'
    isAlertOpen.value = true

    setTimeout(() => {
      router.push('/home')
    }, 1000)

  } else {
    mensagem.value = 'Email ou senha inválidos'
    isAlertOpen.value = true
  }
}

function irCadastro() {
  router.push('/cadastro')
}
function trocarSenha() {
  router.push('/trocarsenha')
}
</script>