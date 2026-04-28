<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title class="center">UM VIDEO POR MÊS</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <h1 class="center">Bem-vindo!</h1>
        <h2 class="center">Aproveite o video</h2>

        <div class="video-container">
        <iframe
          src="https://www.youtube.com/embed/EdsLhCBu5wc"
          frameborder="0"
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen>
        </iframe>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import {
  IonPage, IonHeader, IonToolbar,
  IonTitle, IonContent
} from '@ionic/vue'
</script>

<style>
.center{
  text-align: center;
}
.video-container {
  position: relative;
  width: 100%;
  padding-bottom: 56.25%;
}

.video-container iframe {
  position: absolute;
  width: 100%;
  height: 100%;
}
</style>