<script setup lang="ts" name="EmailForm">
import gsap from 'gsap'
import { DURATION, EASE } from '@animation'

import rightImg from '@assets/svg/work.svg'
import WeChat from '@assets/photos/QR/WeChat.jpg'
import QQ from '@assets/photos/QR/QQ.jpg'
import XiaoHongShu from '@assets/photos/QR/XiaoHongShu.jpg'

import { onMounted } from 'vue'

let send: (() => void) | null = null

onMounted(() => {
  send = () => {
    const nameInput = document.querySelector<HTMLInputElement>('#username')
    const emailInput = document.querySelector<HTMLInputElement>('#userEmail')
    const needInput = document.querySelector<HTMLInputElement>('#userNeed')

    if (!nameInput) return
    if (!emailInput) return
    if (!needInput) return

    const name = nameInput.value
    const email = emailInput.value
    const need = needInput.value

    const sendEmail = gsap.context((self) => {
      self.add('success', () => {
        const successAnim = gsap.timeline()
        successAnim.to([nameInput, emailInput, needInput], {
          xPercent: 125,
          onComplete: () => {
            nameInput.value = ''
            emailInput.value = ''
            needInput.value = ''
          },
        })
        successAnim.set([nameInput, emailInput, needInput], {
          xPercent: -125,
        })
        successAnim.to([nameInput, emailInput, needInput], {
          xPercent: 0,
        })
      })

      self.add('fault', () => {
        gsap.to([nameInput, emailInput, needInput], {
          keyframes: {
            rotate: [0, -5, 0, 5, 0],
          },
          transformOrigin: 'center center',
          duration: DURATION.base,
          ease: EASE.breathe,
          onStart: () => {
            nameInput.value = ''
            emailInput.value = ''
            needInput.value = ''
          },
        })
      })
    })

    if (!name || !email || !need) {
      sendEmail.fault()

      return
    }

    const formData = new FormData()
    formData.append('name', name)
    formData.append('email', email)
    formData.append('need', need)

    fetch('https://quickform.cn/api/9s1pujmolr', {
      method: 'POST',
      body: formData,
    })
      .then((res) => res.json)
      .then((data) => {
        console.log(data)
        sendEmail.success()
      })
      .catch((err) => {
        console.error(err)
        sendEmail.fault()
      })
  }
})
</script>

<template>
  <section class="w-screen h-screen relative">
    <div
      class="w-[90vw] h-[85vh] bg-(--green) absolute left-1/2 top-27/50 -translate-1/2 flex"
      style="border-radius: 100px"
    >
      <div
        class="h-full w-[50%] font-OutFit text-(--black) flex flex-col justify-center py-[10vh] pl-[6vw] overflow-hidden"
      >
        <div class="text-[4.2rem] mb-[8vh] leading-12">
          GET IN TOUCH :]<br />
          <span class="font-ThinFit text-[1.3rem]">交个朋友？谈场合作？联系我，或者我联系你</span>
        </div>

        <div class="flex-1">
          <span class="font-ThinFit chinese-form">你的称呼 / </span>YOUR NAME<br />
          <input
            type="text"
            class="form-input rounded-full mt-2 px-5 bg-(--white) h-[6vh] w-[32vw]"
            id="username"
          />
        </div>

        <div class="flex-1">
          <span class="font-ThinFit chinese-form">你的邮箱 / </span>YOUR EMAIL<br />
          <input
            type="text"
            class="form-input rounded-full mt-2 px-5 bg-(--white) h-[6vh] w-[32vw]"
            id="userEmail"
          />
        </div>

        <div class="flex-1">
          <span class="font-ThinFit chinese-form">有何贵干 / </span>YOUR NEED<br />
          <input
            type="text"
            class="form-input rounded-full mt-2 px-5 bg-(--white) h-[6vh] w-[32vw]"
            id="userNeed"
          />
        </div>

        <div class="w-full flex gap-[3vw] mt-5">
          <div class="font-ThinFit text-[14px] text-center">
            <img :src="WeChat" alt="" class="w-20 mb-2" />
            WeChat
          </div>
          <div class="font-ThinFit text-[14px] text-center">
            <img :src="QQ" alt="" class="w-20 mb-2" />
            QQ
          </div>
          <div class="font-ThinFit text-[14px] text-center">
            <img :src="XiaoHongShu" alt="" class="w-20 mb-2" />
            XiaoHongShu
          </div>

          <div
            type="submit"
            class="submit-btn w-25 h-12 rounded-full bg-transparent relative self-center"
            v-on:click="send()"
          ></div>
        </div>
      </div>

      <div class="bg-(--black) h-full w-[50%] email-right flex justify-center items-center">
        <img :src="rightImg" alt="" class="w-[95%]" />
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.chinese-form {
  letter-spacing: 5px;
}

.email-right {
  border-radius: 0 100px 100px 0;
  border-top: 3px var(--white) solid !important;
  border-right: 3px var(--white) solid !important;
  border-bottom: 3px var(--white) solid !important;
}

.submit-btn {
  border: 0.5vh var(--black) solid !important;

  &::after {
    content: 'SUBMIT';

    text-align: center;
    font-size: 18px;
    line-height: 38px;

    position: absolute;
    top: -40%;
    left: -0.5vh;
    width: 110.5%;
    height: 48px;

    background-color: var(--white);
    border: 0.5vh var(--black) solid !important;
    border-radius: 999px;

    transition: all var(--motion-duration-base);
    cursor: pointer;
  }

  &:hover::after {
    top: -0.5vh;
  }
}

.form-input {
  border: 0.5vh var(--black) solid !important;

  &:focus {
    outline: none !important;
  }
}
</style>
