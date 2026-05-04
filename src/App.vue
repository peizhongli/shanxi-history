<template>
  <van-nav-bar fixed placeholder class="nav" />
  <main>
    <RouterView />
  </main>
  <van-tabbar
    class="tabbar"
    route
    placeholder
    v-model="active"
    active-color="#9d3621"
  >
    <van-tabbar-item replace to="/" icon="wap-home">首页</van-tabbar-item>
    <van-tabbar-item replace to="/activity" icon="photograph"
      >活动</van-tabbar-item
    >
    <van-tabbar-item replace to="/list" icon="star">藏品</van-tabbar-item>
  </van-tabbar>
</template>

<script setup>
import { ref } from "vue";
const active = ref();
</script>

<style lang="less">
:root {
  --main-color: #9d3621;
  --light-color: #99584b;
}
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.nav .van-nav-bar {
  background: var(--main-color) url(./assets/images/logo.png) no-repeat;
  background-size: auto 80%;
  background-position: center;
}

.tabbar {
  box-shadow: 0 0 2px var(--main-color);
}

main {
  padding: 24px 12px 160px;
  background: var(--light-color) url(./assets/images/bg.png) no-repeat;
  background-size: 100% auto;
  background-position: bottom center;
  color: #fff;

  h1 {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    text-align: center;

    &::before,
    &::after {
      content: "";
      display: block;
      width: 30px;
      height: 2px;
    }

    &::before {
      background: linear-gradient(to right, transparent, #fff);
      margin-right: 6px;
    }

    &::after {
      background: linear-gradient(to left, transparent, #fff);
      margin-left: 6px;
    }
  }

  p {
    margin-top: 20px;
    text-indent: 2em;
    text-align: justify;
  }

  img {
    width: 100%;
    display: block;
    margin-top: 20px;

    & + img {
      margin-top: 10px;
    }
  }
}
</style>
