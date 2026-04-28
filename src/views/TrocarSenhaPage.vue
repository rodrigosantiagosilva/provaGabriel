<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Trocar Senha</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <ion-item>
        <ion-label position="stacked">Email</ion-label>
        <ion-input v-model="email" />
      </ion-item>

      <ion-item>
        <ion-label position="stacked">Nova Senha</ion-label>
        <ion-input type="password" v-model="novaSenha" />
      </ion-item>

      <ion-button expand="block" @click="alterarSenha">
        Alterar Senha
      </ion-button>

      <ion-alert
        :is-open="isAlertOpen"
        :header="mensagem"
        :buttons="['OK']"
        @didDismiss="isAlertOpen = false"
      />

      <ion-button expand="block" fill="clear" @click="voltar">
        Voltar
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

const email = ref('')
const novaSenha = ref('')

const { trocarSenha } = useCadastro()

const isAlertOpen = ref(false)
const mensagem = ref('')

function alterarSenha() {

  if (!email.value || !novaSenha.value) {
    mensagem.value = 'Preencha todos os campos'
    isAlertOpen.value = true
    return
  }

  const ok = trocarSenha(email.value, novaSenha.value)

  if (ok) {
    mensagem.value = 'Senha alterada com sucesso'
    isAlertOpen.value = true

    setTimeout(() => {
      router.push('/')
    }, 1000)

  } else {
    mensagem.value = 'Usuário não encontrado'
    isAlertOpen.value = true
  }
}

function voltar() {
  router.push('/cadastro')
}
</script>