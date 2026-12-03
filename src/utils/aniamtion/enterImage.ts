import gsap from 'gsap'

import { prefersReducedMotion } from '@animation'

/**
 * 图片进场：斜向进入转竖直展开 + 缩小。
 * 总时长1s
 */
export function imageLeftEnter(ele: Element) {
  // 降级：不设任何 clip-path，元素以完整矩形直接显示。
  if (prefersReducedMotion()) return gsap.timeline()

  gsap.set(ele, {
    clipPath: 'polygon(100% 0%, 100% 100%, 100% 100%, 100% 0%)',
  })

  const imageTl = gsap.timeline()

  imageTl.to(ele, {
    clipPath: 'polygon(100% 0%, 100% 100%, 70% 100%, 50% 0%)',
    ease: 'power1.out',
  })

  imageTl.to(
    ele,
    {
      clipPath: 'polygon(100% 0%, 100% 100%, 0% 100%, 0% 0%)',
      ease: 'power1.inOut',
      duration: 0.55,
    },
    0.45,
  )

  imageTl.from(
    ele,
    {
      duration: 1,
      scale: 1.8,
      ease: 'power1.inOut',
    },
    0,
  )

  imageTl.pause()

  return imageTl
}
