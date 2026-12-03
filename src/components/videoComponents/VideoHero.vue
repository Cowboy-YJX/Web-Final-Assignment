<script setup lang="ts" name="VideoHero">
import { DURATION, EASE } from '@animation'
import { TextPlugin } from 'gsap/TextPlugin'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import gsap from 'gsap'
gsap.registerPlugin(TextPlugin, ScrambleTextPlugin, ScrollToPlugin)

import { onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'

import { useGloballAnimationStore } from '@stores/globallAnimation'

import one from '@assets/photos/covers/video-01.webp'
import two from '@assets/photos/covers/video-02.webp'
import three from '@assets/photos/covers/video-03.webp'
import four from '@assets/photos/covers/video-04.webp'
import five from '@assets/photos/covers/video-05.webp'
import six from '@assets/photos/covers/video-06.webp'
import tvSrc from '@assets/svg/tv.svg'

import { textEnter, textEnterMask } from '@/utils/aniamtion/enterText'

import type VideoItem from '@/interface/video/VideoItem'

const { isScreen } = storeToRefs(useGloballAnimationStore())

const toTop = ref<HTMLElement | null>(null)
const mask = ref<Element | null>(null)
const video = ref<HTMLVideoElement | null>(null)
const videoContainer = ref<Element | null>(null)
const totalTitle = ref<Element | null>(null)
const subTitle = ref<Element | null>(null)
const upArrow = ref<Element | null>(null)
const upText = ref<HTMLElement | null>(null)
const tv = ref<Element | null>(null)

const videoItems: VideoItem[] = [
  {
    titleEN: 'Good Night PunPun',
    titleCN: '被挚爱诅咒的一生',
    cover: one,
    videoSrc:
      '//player.bilibili.com/player.html?isOutside=true&aid=113996870981636&bvid=BV1w5KWeVEdJ&cid=28373156439&p=1',
    date: '2025.2',
  },
  {
    titleEN: 'The Legend Of Zelda',
    titleCN: '塞尔达传说:时之笛',
    cover: two,
    videoSrc:
      '//player.bilibili.com/player.html?isOutside=true&aid=117568471829296&bvid=BV1ni4B6jEY3&cid=43376578192&p=1',
    date: '2026.11',
  },
  {
    titleEN: 'In Nolan We Trust',
    titleCN: '诺兰电影混剪',
    cover: three,
    videoSrc:
      '//player.bilibili.com/player.html?isOutside=true&aid=380347744&bvid=BV1xZ4y1Q7bU&cid=475174968&p=1',
    date: '2023.8',
  },
  {
    titleEN: 'Tenet Trailer',
    titleCN: '信条宣传片',
    cover: four,
    videoSrc:
      '//player.bilibili.com/player.html?isOutside=true&aid=884313991&bvid=BV1DK4y1Y7zb&cid=227440980&p=1',
    date: '2022.12',
  },
  {
    titleEN: 'The Climber',
    titleCN: '孤高之人',
    cover: five,
    videoSrc:
      '//player.bilibili.com/player.html?isOutside=true&aid=1052854725&bvid=BV1rH4y1T7Uj&cid=1500240458&p=1',
    date: '2024.4',
  },
  {
    titleEN: 'Space Cowboy',
    titleCN: '星际牛仔',
    cover: six,
    videoSrc:
      '//player.bilibili.com/player.html?isOutside=true&aid=116143415103801&bvid=BV1kcADzvEWr&cid=36371760024&p=1',
    date: '2020.4',
  },
]

const videoWords = [
  'Do not go gentle into that good night. Old age should burn and rave at close of day; Rage, rage against the dying of the light.',
  "When fortune smiles on something as violent and ugly as revenge, it seems proof like no other that not only does God exist, you're doing His will.",
  'Birds have no consciousness, they simply fllow their instincts, singlemindedly striving upward.',
  "I hope you live a life you're proud of. If you find that you're not, I hope you have the strength to start all over again.",
]

let videoTitleTl: GSAPTimeline | null = null

onMounted(() => {
  const videoNum = document.querySelector('.video-num')
  const videoTitle = document.querySelectorAll('.video-title')
  const vidoeEnglish = document.querySelectorAll('.video-english')
  const titleMask = document.querySelectorAll('.title-mask')
  const videoItem = document.querySelectorAll<HTMLElement>('.video-item')
  const videoBg = document.querySelector('#video-mask')
  const faultOuter = document.querySelectorAll('.fault-outer')
  const faultText = document.querySelectorAll<HTMLElement>('.fault-text')

  if (!videoNum) return
  if (!titleMask) return
  if (!videoItem) return
  if (!videoTitle) return
  if (!vidoeEnglish) return
  if (!videoBg) return
  if (!faultOuter) return
  if (!faultText) return
  if (!toTop.value) return
  if (!mask.value) return
  if (!video.value) return
  if (!videoContainer.value) return
  if (!totalTitle.value) return
  if (!subTitle.value) return
  if (!upText.value) return
  if (!tv.value) return

  function clickVideo(e: Event) {
    isScreen.value = true

    let parentElement: HTMLElement = e.target as HTMLElement
    while (!(parentElement as HTMLElement).hasAttribute('index')) {
      parentElement = parentElement.parentElement!
    }
    const index = Number.parseInt(parentElement.getAttribute('index')!)

    const videoTl = gsap.timeline()
    videoTl.set(videoContainer.value, { top: window.scrollY, display: 'block', opacity: 1 })
    videoTl.to([mask.value, video.value], {
      scaleX: 1,
      transformOrigin: 'left center',
      onComplete: () => {
        video.value!.src = videoItems[index]!.videoSrc
      },
    })
    video.value?.addEventListener('load', () => {
      gsap.to(mask.value, { scaleX: 0, transformOrigin: 'right center' })
    })
  }

  function closeVideo() {
    gsap.to(videoContainer.value, {
      display: 'none',
      opacity: 0,
      onComplete: () => {
        video.value!.src = ''
        isScreen.value = false
      },
    })
  }

  function init() {
    videoTitle.forEach((ele) => {
      gsap.set(ele, {
        opacity: 0,
      })
    })

    videoItem.forEach((ele) => {
      gsap.set(ele, {
        opacity: 0,
      })
    })
  }
  init()

  // 视频元素动画
  videoItem.forEach((ele, index) => {
    const videoItemTl = gsap.timeline({
      scrollTrigger: {
        trigger: ele,
        start: 'top 75%',
      },
    })

    let timer: number | null = null
    videoItemTl.to(ele, {
      opacity: 1,
      onStart: () => {
        timer = setInterval(() => {
          const xRandom = (Math.random() - 0.5) * 8
          const yRandom = (Math.random() - 0.5) * 15
          faultText[index]!.style.transform = `translate(${xRandom}%, ${yRandom}%)`

          const x1 = Math.random() * 40
          const y1 = Math.random() * 35
          faultText[index]!.style.clipPath =
            `polygon(${x1}% ${y1}%, ${x1}% ${100 - y1}%, ${100 - x1}% ${100 - y1}%, ${100 - x1}% ${y1}%)`
        }, 30)
      },
    })

    videoItemTl.to(faultOuter[index]!, {
      keyframes: {
        opacity: [1, 0, 1, 0, 1, 0],
      },
      duration: DURATION.slow,
      onComplete: () => {
        clearInterval(timer!)
      },
    })
  })

  // 视频标题动画
  videoItem.forEach((ele, index) => {
    videoTitleTl = gsap.timeline({
      scrollTrigger: {
        trigger: ele,
        start: 'top center',
      },
      defaults: {
        duration: DURATION.base,
        ease: EASE.linear,
      },
    })

    videoTitleTl.to(
      vidoeEnglish[index]!,
      {
        scrambleText: {
          text: videoItems[index]!.titleEN,
          chars: 'lowerCase',
          oldClass: 'text-(--green)',
        },
        duration: DURATION.scene,
      },
      0,
    )

    videoTitleTl.from(
      titleMask[index]!,
      {
        xPercent: -100,
        onComplete: () => {
          gsap.set(videoTitle[index]!, { opacity: 1 })
          gsap.to(titleMask[index]!, { xPercent: 100, delay: DURATION.instant })
        },
      },
      DURATION.fast,
    )
  })

  const titleEnter = textEnterMask(totalTitle.value, 'chars', 'y', DURATION.instant)
  const subTitleTl = textEnter(subTitle.value!, 'words', 'y', DURATION.instant)

  const titleTl = gsap.timeline()

  titleTl?.add(titleEnter!, DURATION.scene)
  titleTl.to(
    videoNum,
    {
      textContent: '6',
      snap: 'textContent',
      duration: DURATION.slow,
      ease: EASE.linear,
    },
    '>-0.8',
  )
  titleTl.add(subTitleTl!, '0.5')

  gsap.to(tv.value, {
    keyframes: {
      rotate: [-2, 2],
    },
    repeat: -1,
    yoyo: true,
    duration: DURATION.slow,
    ease: EASE.breathe,
  })
  const hint = gsap.to(upArrow.value, {
    yPercent: -10,
    yoyo: true,
    repeat: -1,
    duration: DURATION.slow,
    ease: EASE.breathe,
  })
  const spring = gsap.to([upArrow.value, tv.value], {
    keyframes: {
      y: [0, 100, -600],
    },
    ease: EASE.in,
    duration: DURATION.slow,
  })
  spring.pause(0)

  toTop.value.onclick = () => {
    hint.pause()
    spring.play()
    gsap.to(window, {
      scrollTo: 0,
      duration: DURATION.slow,
      delay: 0.5,
      onComplete: () => {
        spring.pause(0)
        hint.play(0)
      },
    })
  }

  upText.value.onmouseover = () => {
    gsap.to(upText.value, {
      scaleY: 1.1,
    })
  }
  upText.value.onmouseleave = () => {
    gsap.to(upText.value, {
      scaleY: 1,
    })
  }

  videoItem.forEach((ele) => {
    ele.onclick = clickVideo
  })
  videoBg.addEventListener('click', closeVideo)
})
</script>

<template>
  <section class="relative">
    <div class="w-screen h-[65vh] font-OutFit relative">
      <div class="w-full text-center absolute top-1/2 -translate-y-1/2">
        <div class="text-[18rem]" ref="totalTitle">
          VIDEOS<span class="video-num ml-[5vw]">0</span>
        </div>
        <div
          class="text-[1.5rem] w-full flex px-[12vw] justify-between items-center text-(--green)"
          ref="subTitle"
        >
          <span>MASHUP</span><span class="text-(--white)">✦</span> <span>MAD</span
          ><span class="text-(--white)">✦</span> <span>PROMOTIONAL VIDEO</span
          ><span class="text-(--white)">✦</span> <span>TUTORIALS</span
          ><span class="text-(--white)">✦</span><span>CREATIVE VIDEO</span>
        </div>
      </div>
    </div>

    <div class="video-outer mt-[10vh] px-[8vw]">
      <div
        v-for="(item, index) in videoItems"
        :key="index"
        :index="index"
        class="w-full h-[54.5vh] video-item"
      >
        <div class="w-full h-[40.5vh] overflow-hidden rounded-2xl cursor-pointer relative">
          <div
            class="absolute top-0 left-0 z-10 bg-(--white) w-full h-full flex justify-center items-center fault-outer"
          >
            <span
              class="font-OutFit text-(--black) text-4xl relative z-10 fault-text"
              data-text="NO SIGNAL"
            >
              NO SIGNAL
            </span>
          </div>
          <img
            :src="item.cover"
            alt=""
            class="absolute top-0 left-0 object-cover w-full h-full video-cover"
          />
        </div>

        <div class="w-full h-[10vh] mt-[4vh]">
          <div class="w-max font-ThinFit text-[17px] mt-[1vh] relative overflow-hidden">
            <div class="video-title">{{ item.titleCN }} | {{ item.date }}</div>

            <div class="absolute w-full h-full bg-(--green) top-0 left-0 title-mask"></div>
          </div>

          <div>
            <div class="font-OutFit text-[3rem] video-english"></div>
          </div>
        </div>
      </div>
    </div>

    <div class="w-screen px-[16vw] pb-[8vh] mt-[15vh] font-ThinFit text-center">
      <div class="w-full h-[30vw] relative cursor-pointer" ref="toTop">
        <svg
          viewBox="0 0 1125 700"
          class="w-[15vw] absolute left-1/2 top-1/2 -translate-1/2 overflow-visible"
        >
          <polygon
            points="626.14,389.86 539.72,389.86 539.72,543.29 375.06,543.29 375.06,389.86 288.64,389.86 457.39,198.74"
            class="fill-(--green)"
            ref="upArrow"
          />
          <image :href="tvSrc" width="1125" y="-25" class="origin-center" ref="tv" />
        </svg>

        <div
          class="font-OutFit text-(--green) text-[5rem] absolute left-1/2 bottom-[4vw] -translate-x-1/2"
          ref="upText"
        >
          BACK TO UP
        </div>
      </div>

      <div
        class="w-full flex gap-[5vw] justify-center items-start text-left"
        style="letter-spacing: 1px"
      >
        <div class="flex-1" v-for="(item, index) in videoWords" :key="index">
          {{ item }}
        </div>
      </div>
    </div>

    <div
      class="absolute w-screen z-10 h-screen opacity-0"
      style="display: none"
      ref="videoContainer"
    >
      <div class="w-screen h-screen bg-(--black) opacity-85" id="video-mask"></div>
      <div
        class="absolute z-10 left-1/2 top-11/20 -translate-1/2 w-[80vw] h-[50vw] bg-(--green) scale-x-0"
        ref="mask"
      ></div>
      <iframe
        src=""
        scrolling="no"
        border="0"
        frameborder="no"
        framespacing="0"
        ref="video"
        class="w-[80vw] h-[50vw] absolute left-1/2 top-11/20 -translate-1/2"
      ></iframe>
    </div>
  </section>
</template>

<style scoped lang="scss">
.video-num {
  letter-spacing: 1vw;

  color: transparent !important;
  -webkit-text-stroke: 4px var(--green) !important;
}

.video-outer {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20vh 6vw;
  justify-items: center;
}

.video-title {
  letter-spacing: 3px;
  word-spacing: 18px;
}

.video-item {
  & .video-cover {
    filter: grayscale(100%);
    transition:
      filter var(--motion-duration-base) var(--motion-ease-linear),
      scale var(--motion-duration-base) var(--motion-ease-out-soft);
  }

  &:hover .video-cover {
    filter: grayscale(0%);
    scale: 0.9;
  }
}

.fault-text {
  letter-spacing: 5px;

  &::before {
    content: attr(data-text);

    position: absolute;
    left: 0;
    transform: translate(-1%, 0);

    color: blue !important;
    mix-blend-mode: darken;
  }

  &::after {
    content: attr(data-text);

    position: absolute;
    left: 0;
    transform: translate(1%, 0);

    color: red !important;
    mix-blend-mode: darken;
  }
}
</style>
